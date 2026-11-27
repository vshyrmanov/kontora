import { redirect } from "next/navigation";

export default function RootPage() {
  /* Корень всегда ведёт на рабочую страницу.
     Если пользователь не авторизован, layout дашборда отправит его на логин. */
  redirect("/visits");
}
