import { MyInput } from "src/shared/ui/Myinput";
import { regester } from "/src/entities/user/api";
import { User } from "/src/entities/user/model";

export function init() {
  const user = new User("Java", "java4445", "java@gmail.com", "samurai", "Javoxir Fayzullayev")

  regester(user);
  console.log(  regester(user));
  

  console.log(user);

  const usernameInput = MyInput("username", "text", "Username", "/icon/user.svg");

  document.body.appendChild(usernameInput);
}
