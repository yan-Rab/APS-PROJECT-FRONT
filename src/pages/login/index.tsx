import { useState } from "react"
import { Container, LoginBox } from "./styles"
import { Button, TextField } from "@radix-ui/themes"
import { EnvelopeClosedIcon, LockClosedIcon, EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons"
import { login } from "../../services/api"
import { useNavigate } from "react-router"
import toast from "react-hot-toast"

const Signal = () => (
  <svg width="100%" height="60" viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg">
    <path
      className="ecg"
      d="
      M 0 60
      L 80 60
      L 110 60
      L 130 40
      L 150 80
      L 170 20
      L 190 100
      L 210 60
      L 300 60
      L 330 60
      L 350 45
      L 370 75
      L 390 60
      L 600 60
    "
    />
  </svg>
)


function Login() {
  const [passwordIsVisible, setPasswordIsVisible] = useState(false)
  const [mail, setMail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  async function handleLogin() {
    try {
      const data = await login(mail, password);
      navigate("/"); // redireciona após sucesso
    } catch (error) {
      
    }
  }

  return (
    <Container>

      <LoginBox>
        <h1 className="h1 roboto-bold">UPX LABS</h1>
        <p className="text roboto-regular">Sistema de análise de Imagens</p>
        <h2 className="h2 roboto-semibold">Bem-vindo de volta</h2>
        <p className="text roboto-regular">Faça login para acessar seus exames</p>

        <section className="input-group">
          <label className="text label roboto-regular">Email</label>
          <TextField.Root 
            value={mail} 
            onChange={(e) => setMail(e.target.value)} 
            type="email" 
            className="input" 
            placeholder="example@gmail.com">
            <TextField.Slot>
              <EnvelopeClosedIcon height="16" width="16" />
            </TextField.Slot>
          </TextField.Root>
        </section>

        <section className="input-group">
          <label className="text label roboto-regular">Senha</label>
          <TextField.Root 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            type={passwordIsVisible ? 'text' : 'password'} 
            className="input" 
            placeholder="-------">
            <TextField.Slot>
              <LockClosedIcon height="16" width="16" />
            </TextField.Slot>

            <TextField.Slot className="pointer" onClick={() => setPasswordIsVisible(!passwordIsVisible)}>
              {passwordIsVisible ? (
                <EyeOpenIcon height="16" width="16" />
              ) : (
                <EyeClosedIcon height="16" width="16" />
              )}
            </TextField.Slot>
          </TextField.Root>
        </section>

        <Button highContrast className="button-login" onClick={handleLogin}>Entrar</Button>
        <span className="text forget-password pointer">Esqueceu a senha?</span>
        <Signal />
      </LoginBox>
    </Container>
  )
}

export default Login