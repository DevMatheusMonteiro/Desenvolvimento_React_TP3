import { RegisterForm } from "../../components/RegisterForm";
import { Container, tableCustomStyles } from "./styles";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { Button } from "../../components/Button";
import { IconButton } from "../../components/IconButon";
import { registerUser } from "../../services/authService";
import { listUsers, getUser, deleteUser } from "../../services/userService";
import DataTable from "react-data-table-component";
import { useTheme } from "styled-components";
import { IoTrash } from "react-icons/io5";

export default function Ex13() {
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

  const theme = useTheme();
  const customStyles = tableCustomStyles(theme);
  const [status, setStatus] = useState();
  const [users, setUsers] = useState([]);

  const columns = [
    { name: "Nome", selector: (row) => row.name, sortable: true },
    { name: "Telefone", selector: (row) => row.telephone },
    { name: "Email", selector: (row) => row.email },
    {
      name: "Data de Criação",
      selector: (row) => row.created_at.toDate().toLocaleString(),
      sortable: true,
    },
    {
      name: "",
      cell: (row) => (
        <IconButton
          style={{ color: theme.colors.tomato }}
          title="Remover"
          icon={IoTrash}
          onClick={(e) => {
            e.stopPropagation();
            onDeleteUser(row.id);
          }}
        />
      ),
    },
  ];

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

  async function fetchUser(id) {
    const user = await getUser(id);
    if (user) {
      setValue("name", user.name);
      setValue("email", user.email);
      setValue("telephone", user.telephone);
    }
  }

  async function onDeleteUser(id) {
    if (window.confirm("Confirma a exclusão deste usuário?")) {
      await deleteUser(id);
      await fetchUsers();
    }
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

        {users.length > 0 && (
          <div className="user-list">
            <h2>Usuários Registrados</h2>
            <DataTable
              columns={columns}
              data={users}
              pagination
              customStyles={customStyles}
              onRowClicked={(row) => fetchUser(row.id)}
            />
          </div>
        )}
      </Container>
    </main>
  );
}
