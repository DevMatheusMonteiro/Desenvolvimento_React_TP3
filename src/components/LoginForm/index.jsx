import { Container } from "./styles";
import { Input } from "../Input";
import { Button } from "../Button";

export function LoginForm({
  propsEmail,
  propsPassword,
  onSubmit,
  errors = {},
}) {
  return (
    <Container onSubmit={onSubmit}>
      <h2>Login</h2>
      <div className="form-group">
        <div>
          <Input label="Email" id="email" {...propsEmail} />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>
        <div>
          <Input label="Senha" id="password" {...propsPassword} />
          {errors.password && (
            <p className="error">{errors.password.message}</p>
          )}
        </div>
      </div>
      <Button title="Entrar" />
    </Container>
  );
}
