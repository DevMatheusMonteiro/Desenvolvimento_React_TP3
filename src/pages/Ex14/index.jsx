import { UpdateForm } from "../../components/UpdateForm";
import { Container, tableCustomStyles } from "./styles";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { Button } from "../../components/Button";
import { IconButton } from "../../components/IconButon";
import {
  listUsers,
  getUser,
  deleteUser,
  updateUser,
} from "../../services/userService";
import DataTable from "react-data-table-component";
import { useTheme } from "styled-components";
import { IoTrash } from "react-icons/io5";

export default function Ex14() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", telephone: "" },
  });

  const theme = useTheme();
  const customStyles = tableCustomStyles(theme);
  const [status, setStatus] = useState();
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);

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
      await updateUser({ id: selectedUserId, name, telephone });
      setStatus({ success: true, message: "Usuário atualizado com sucesso!" });
      reset();
      await fetchUsers();
    } catch (e) {
      setStatus({
        success: false,
        message: e.message || "Erro ao atualizar usuário",
      });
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
      setValue("telephone", user.telephone);
      setSelectedUserId(user.id);
    }
  }

  async function onDeleteUser(id) {
    if (window.confirm("Confirma a exclusão deste usuário?")) {
      await deleteUser(id);
      await fetchUsers();
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <main>
      <Container>
        <UpdateForm
          onSubmit={handleSubmit(onSubmit)}
          propsName={propsName}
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
