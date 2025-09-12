import { RegisterForm } from "../../components/RegisterForm";
import { Container } from "./styles";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { Button } from "../../components/Button";

import { registerUser } from "../../services/authService";
import { listUsers } from "../../services/userService";

export default function Ex10() {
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
  const [users, setUsers] = useState([]);

  async function onSubmit() {
    try {
      await registerUser({
        email,
        name,
        telephone,
        password,
      });
      setStatus({ success: true, message: "Usuário registrado com sucesso!" });
      reset();
      await fetchUsers();
    } catch (e) {
      if (e.code === "auth/email-already-in-use") {
        setStatus({ success: false, message: "Email já está em uso" });
        return;
      } else if (e.code === "auth/weak-password") {
        setStatus({
          success: false,
          message: "Senha deve ter ao menos 6 caracteres",
        });
        return;
      } else if (e.code === "auth/invalid-email") {
        setStatus({ success: false, message: "Email inválido" });
        return;
      } else {
        setStatus({
          success: false,
          message: e.message || "Erro ao registrar usuário",
        });
      }
    }
  }

  async function fetchUsers() {
    const userList = await listUsers();
    setUsers(userList);
  }

  const name = watch("name", "");
  const email = watch("email", "");
  const password = watch("password", "");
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

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <main>
      <Container>
        <RegisterForm
          onSubmit={handleSubmit(onSubmit)}
          propsName={propsName}
          propsEmail={propsEmail}
          propsPassword={propsPassword}
          propsTelephone={propsTelephone}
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

        {users?.length > 0 && (
          <div className="user-list">
            <h2>Usuários Registrados</h2>
            <ul>
              {users.map((user) => (
                <li key={user.id}>
                  {user.name} - {user.email} - {user.telephone}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </main>
  );
}
