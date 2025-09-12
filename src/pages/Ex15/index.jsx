import { LoginForm } from "../../components/LoginForm";
import { Container } from "./styles";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Button } from "../../components/Button";

import { login } from "../../services/authService";

export default function Ex15() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", email: "", password: "", telephone: "" },
  });
  const [status, setStatus] = useState();

  async function onSubmit() {
    try {
      await login({ email, password });
      setStatus({ success: true, message: "Usuário logado com sucesso!" });
      reset();
    } catch (e) {
      setStatus({
        success: false,
        message: "Email ou senha inválidos. Tente novamente.",
      });
    }
  }

  const email = watch("email", "");
  const password = watch("password", "");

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

  const propsPassword = {
    value: password,
    placeholder: "Sua senha",
    title: "Digite sua senha",
    type: "password",
    onChange: (e) => setValue("password", e.target.value),
    ...register("password", {
      required: "Senha é obrigatória",
      minLength: {
        value: 6,
        message: "Senha deve ter pelo menos 6 caracteres",
      },
    }),
  };

  return (
    <main>
      <Container>
        <LoginForm
          onSubmit={handleSubmit(onSubmit)}
          propsEmail={propsEmail}
          propsPassword={propsPassword}
          errors={errors}
        />

        {status && (
          <div className={`result`}>
            <p className={status.success ? "success" : "error"}>
              {status.message}
            </p>
            <Button title="Ok" onClick={() => setStatus(null)} />
          </div>
        )}
      </Container>
    </main>
  );
}
