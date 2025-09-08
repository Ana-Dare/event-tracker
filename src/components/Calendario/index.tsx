import React from "react";
import style from "./Calendario.module.scss";
import ptBR from "./localizacao/ptBR.json";
import Kalend, { CalendarEvent, CalendarView, OnEventDragFinish } from "kalend";
import "kalend/dist/styles/index.css";
import useAtualizarEvento from "../../hooks/useAtualizarEvento";
import useListaDeEventos from "../../hooks/useListaDeEventos";

interface IKalendEvento {
  id?: number;
  startAt: string;
  endAt: string;
  summary: string;
  color: string;
}

const Calendario: React.FC = () => {
  const eventosKalend = new Map<string, IKalendEvento[]>();
  const eventos = useListaDeEventos();
  const atualizarEvento = useAtualizarEvento();
  eventos.forEach((evento) => {
    const inicio = new Date(evento.inicio);
    const fim = new Date(evento.fim);

    if (isNaN(inicio.getTime()) || isNaN(fim.getTime())) {
      console.warn("Data inválida:", evento);
      return; // pula esse evento
    }

    const chave = inicio.toISOString().slice(0, 10);

    if (!eventosKalend.has(chave)) {
      eventosKalend.set(chave, []);
    }

    eventosKalend.get(chave)?.push({
      id: evento.id,
      startAt: inicio.toISOString(),
      endAt: fim.toISOString(),
      summary: evento.descricao,
      color: "blue",
    });
  });

  const onEventDragFinish: OnEventDragFinish = (
    kaledEventoInalterado: CalendarEvent,
    kaledEventoAtualizado: CalendarEvent
  ) => {
    const evento = eventos.find(
      (evento) => evento.descricao === kaledEventoAtualizado.summary
    );
    if (evento) {
      const eventoAtualizado = {
        ...evento,
      };
      eventoAtualizado.inicio = new Date(kaledEventoAtualizado.startAt);
      eventoAtualizado.fim = new Date(kaledEventoAtualizado.endAt);
      atualizarEvento(eventoAtualizado);
    }
  };

  return (
    <div className={style.Container}>
      <Kalend
        events={Object.fromEntries(eventosKalend)}
        initialDate={new Date().toISOString()}
        hourHeight={60}
        initialView={CalendarView.WEEK}
        timeFormat={"24"}
        weekDayStart={"Monday"}
        calendarIDsHidden={["work"]}
        language={"customLanguage"}
        customLanguage={ptBR}
        onEventDragFinish={onEventDragFinish}
      />
    </div>
  );
};

export default Calendario;
