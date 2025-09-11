import { RegisterForm } from "../../components/RegisterForm";
import { Container } from "./styles";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function Ex06() {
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
    reset({ name: "", telephone: "" });
    setData(watch());
  }

  const name = watch("name", "");
  const telephone = watch("telephone", "");

  const propsName = {
    value: name,
    placeholder: "Seu nome",
    title: "Digite seu nome completo",
    onChange: (e) => setValue("name", e.target.value),
    ...register("name", { required: "Nome é obrigatório" }),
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
          propsTelephone={propsTelephone}
          errors={errors}
        />

        {data && (
          <div className="result">
            <h3>Dados Enviados</h3>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}
      </Container>
    </main>
  );
}
