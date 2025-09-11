import { useState } from "react";
import { RegisterForm } from "../../components/RegisterForm";
import { Container } from "./styles";

export default function Ex01() {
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
          propsName={{ value: name, onChange: (e) => setName(e.target.value) }}
          propsTelephone={{
            value: telephone,
            onChange: (e) => setTelephone(e.target.value),
          }}
        />
      </Container>
    </main>
  );
}
