import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  max-height: 100%;
  overflow-y: auto;
  width: 100%;
  padding: 2rem 2rem;
  min-height: 100vh;
  background-color: var(--c-gray-7);

  .right {
    display: flex;
    flex-direction: column;
    width: 100%;
    justify-content: center;
    align-items: center;
    height: 100%;

    p {
      color: var(--c-gray-5);
      margin: 0;
    }
  }
`;

export const Form = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 800px;

  .title {
    font-size: 1.4rem;
    color: var(--c-gray-6);
    font-weight: bold;
    margin: 0;
  }

  .text {
    font-size: 1rem;
    color: var(--c-gray-5);
    margin: 0;
  }

  .label {
    font-size: 1rem;
    color: var(--c-gray-6);
  }

  .input {
    height: 40px;
    background: transparent;
    border: 1px solid #cbd5e1;
    color: var(--c-gray-6);
    border-radius: 0.5rem;
    outline-color: #0f766e;
    padding: 0 1rem;
  }

  .link-img {
    color: #0f766e;
    display: flex;
    gap: 0.4rem;
    align-items: center;
  }

  .textarea {
    height: 200px;
    background-color: transparent;
    border: 1px solid #cbd5e1;
    outline-color: #0f766e;
    color: var(--c-gray-6);
  }

  .groups {
    display: flex;
    align-items: end;
    flex-direction: row;
    justify-content: space-between;
    gap: 2rem;
  }

  .group {
    display: flex;
    flex-direction: column;
    width: 90%;
    max-width: inherit;
    gap: 0.5rem;

    label {
      color: #334155;
      font-size: 1rem;
    }
  }
`;

export const Card = styled.div`
  display: flex;
  margin-top: 2rem;
  flex-direction: column;
  border: 1px solid #cbd5e1;
  border-radius: 1rem;
  background: white;
  gap: 1.5rem;
  padding: 2rem 2rem;

  .title {
    font-size: 1.2rem;
    color: var(--c-gray-6);
    font-weight: bold;
    margin: 0;
  }

  .form-box {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
`;


export const NavBar = styled.div`
  display: flex;
  width: 100%;
  background-color: #F1F5F9;
  border-radius: 12px;
  height: 45px;
  box-shadow: 2px 2px 2px var(--c-gray-7);
  padding: 8px;
`

export const Tab = styled.button<{isActive: boolean}>`
  border-radius: 12px;
  background-color: ${props => props.isActive ? 'white' : 'transparent'};
  padding: 8px;
  border: 0;
  width: 100%;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  outline: none;
  cursor: pointer;
  font-size: 1rem;
  box-shadow: 2px 2px 2px var(--c-gray-7);
  transition-duration: 0.6s;
  color: ${props => props.isActive ? 'var(--c-gray-6)' : 'var(--c-gray-5)'};
`