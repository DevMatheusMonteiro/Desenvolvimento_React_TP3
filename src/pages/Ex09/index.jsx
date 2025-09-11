import { RegisterForm } from "../../components/RegisterForm";
import { Container } from "./styles";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Button } from "../../components/Button";

export default function Ex09() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  const [data, setData] = useState();

  function onSubmit() {
    setData(watch());
    reset({ name: "", email: "", telephone: "" });
  }

  const name = watch("name", "");
  const email = watch("email", "");
  const telephone = watch("telephone", "");

  const propsName = {
    value: name,
    placeholder: "Seu nome",
    title: "Digite seu nome completo",
    onChange: (e) => setValue("name", e.target.value),
    ...register("name", { required: "Nome é obrigatório" }),
  };

  const propsEmail = {
    value: email,
    placeholder: "Seu email",
    title: "Digite seu email",
    onChange: (e) => setValue("email", e.target.value),
    ...register("email", {
      required: "Email é obrigatório",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Digite um email válido",
      },
    }),
  };

  const propsTelephone = {
    value: telephone,
    placeholder: "99 99999-9999",
    title: "Digite apenas números",
    onChange: (e) => setValue("telephone", e.target.value),
    ...register("telephone", {
      required: "Telefone é obrigatório",
      placeholder: "Seu nome",
      pattern: {
        value: /^[0-9]+$/,
        message: "Digite apenas números",
      },
    }),
  };

  return (
    <main>
      <Container>
        <RegisterForm
          onSubmit={handleSubmit(onSubmit)}
          propsName={propsName}
          propsEmail={propsEmail}
          propsTelephone={propsTelephone}
          errors={errors}
        />

        {data && (
          <div className="result">
            <h3>Dados Enviados</h3>

            <pre>{JSON.stringify(data, null, 2)}</pre>
            <Button title="Ok" onClick={() => setData(null)} />
          </div>
        )}
      </Container>
    </main>
  );
}
