import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  width: 100vw;
  height: 100vh;
  justify-content: center;
  align-items: center;
  background: var(--c-gray);
`

export const LoginBox = styled.div`
  display: flex;
  background: white;
  border-radius: 20px;
  align-items: center;
  flex-direction: column;
  box-shadow: 2px 2px 2px 2px #EBF2F2;
  width: 382px;
  gap: 0.8rem;
  height: 500px;
  padding: 32px 32px 24px;

  .h1 {
    font-size: 1.5rem;
    margin: 0;
    font-weight: 700;
    line-height: 2rem;
    color: var(--c-black);
  }

  .h2{
    font-size: 1.125rem;
    margin: 0;
    line-height: 1.75rem;
    color: var(--c-black);
  }

  .text {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin: 0;
    color: var(--c-black);
  }

  .label{
    color: var(--c-gray-3);
  }

  .forget-password {
    color: var(--c-green);
    margin-top: 20px;
  }

  .forget-password:hover{
    opacity: 0.8;
  }

  .input {
    cursor: pointer;
    padding: 10px 1rem;
    gap: 0.5rem;
    border-radius: 8px;
    width: 100%;
    border: 1px solid var(--c-gray);
  }

  .pointer {
    cursor: pointer;
  }

  .input-group {
    display: flex;
    width: 100%;
    flex-direction: column;
    gap: 0.5rem;
  }

  .input:hover {
    border: 1px solid var(--c-green) !important;
  }

  .input:active{
    border: 1px solid var(--c-green) !important;
  }

  .input.input-mail {}

  .input.input-password {}

  .button-login {
    margin: 20px 0 0;
    padding: 10px 16px;
    width: 100%;
    color: white;
    background: var(--c-green);
    border-radius: 8px;
    cursor: pointer;
  }
  .button-login:hover{
    opacity: 0.8;
  }
`