import {
  buildAppointmentCalendarMeta,
  generateAgents,
  generateAppointments,
  generateMessages,
  generateNotifications,
  generateProperties,
} from "./mock-generators";

export const agents = generateAgents(20);

export const properties = generateProperties(agents, 50);

export const appointments = generateAppointments(properties, agents, 30);

export const appointmentCalendarMeta =
  buildAppointmentCalendarMeta(appointments);

const messageData = generateMessages(properties, agents, 100);

export const conversations = messageData.conversations;

export const messages = messageData.messages;

export const notifications = generateNotifications(properties, 40);
