import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 2rem 2rem;
  min-height: 100vh;
  background-color: var(--c-gray-7);

  .header {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
  }

  .search-container {
    background: white;
    border-radius: 6px;
    display: flex;
    width: max-content;
    margin-top: 10px;
    box-shadow: 2px 2px 2px #94A3B8;
    gap: 0.5rem;
    padding: 0.7rem;
  }

  .h1 {
    font-size: 1.4rem;
    color: var(--c-gray-6);
    font-weight: bold;
    margin: 0;
  }

  .text {
    font-size: 1rem;
    color: var(--c-gray-5);
    margin: 8px 0 8px 0;
  }

  .new-diagnosis {
    border-radius: 6px;
    color: white;
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    height: 50px;
    font-size: 1rem;
    background-color: var(--c-green);
    transition-duration: 0.4s;
    width: max-content;
    padding: 0.5rem 1rem;
    color: white;
    border: 0;
  }

  .new-diagnosis:hover{
    opacity: 0.8;
  }
`;
