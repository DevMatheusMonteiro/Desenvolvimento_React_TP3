import { Container } from "./styles";
import { Input } from "../Input";
import { Button } from "../Button";

export function UpdateForm({
  propsName,
  propsTelephone,
  onSubmit,
  errors = {},
}) {
  return (
    <Container onSubmit={onSubmit}>
      <h2>Editar Usuário</h2>
      <div className="form-group">
        <div>
          <Input label="Nome" id="name" {...propsName} />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </div>
        <div>
          <Input label="Telefone" id="telephone" {...propsTelephone} />
          {errors.telephone && (
            <p className="error">{errors.telephone.message}</p>
          )}
        </div>
      </div>
      <Button title="Atualizar" />
    </Container>
  );
}
