export const WHATSAPP_PHONE = "32496309459";

export const WHATSAPP_APPOINTMENT_MESSAGE =
  "Hey! Ik wil graag een afspraak aanvragen voor mijn hond/kat.\n\n" +
  "Ras: \n" +
  "Reu/teef: \n" +
  "Leeftijd: \n" +
  "Behandeling: \n" +
  "Extra info: \n" +
  "Gewenste datums/dagen: \n\n" +
  "Bedankt!";

export function getWhatsAppUrl(message = WHATSAPP_APPOINTMENT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
