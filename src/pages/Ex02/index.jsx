import { useState } from "react";
import { RegisterForm } from "../../components/RegisterForm";
import { Container } from "./styles";

export default function Ex02() {
  const [name, setName] = useState("");
  const [telephone, setTelephone] = useState("");
  function onSubmit(e) {
    e.preventDefault();
  }

  return (
    <main>
      <Container>
        <RegisterForm
          onSubmit={onSubmit}
          propsName={{
            value: name,
            onChange: (e) => setName(e.target.value),
            required: true,
            placeholder: "Seu nome",
            title: "Digite seu nome completo",
          }}
          propsTelephone={{
            value: telephone,
            onChange: (e) => setTelephone(e.target.value),
            required: true,
            placeholder: "99 99999-9999",
          }}
        />
      </Container>
    </main>
  );
}
