import { Container } from "./styles";
import { Input } from "../Input";
import { Button } from "../Button";

export function RegisterForm({
  propsName,
  propsEmail,
  propsPassword,
  propsTelephone,
  onSubmit,
  errors = {},
}) {
  return (
    <Container onSubmit={onSubmit}>
      <h2>Cadastro</h2>
      <div className="form-group">
        <div>
          <Input label="Nome" id="name" {...propsName} />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </div>
        {propsEmail && (
          <div>
            <Input label="Email" id="email" {...propsEmail} />
            {errors.email && <p className="error">{errors.email.message}</p>}
          </div>
        )}
        {propsPassword && (
          <div>
            <Input label="Senha" id="password" {...propsPassword} />
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
          </div>
        )}
        <div>
          <Input label="Telefone" id="telephone" {...propsTelephone} />
          {errors.telephone && (
            <p className="error">{errors.telephone.message}</p>
          )}
        </div>
      </div>
      <Button title="Cadastrar" />
    </Container>
  );
}
