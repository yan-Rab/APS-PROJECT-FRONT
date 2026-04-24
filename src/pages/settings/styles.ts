import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 2rem 2rem;
  min-height: 100vh;
  background-color: var(--c-gray-7);

  .h1 {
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
`;


export const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  .groups {
    display: flex;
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

  button {
    display: flex;
    width: max-content;
  }
`