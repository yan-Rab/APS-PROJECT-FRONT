import styled from 'styled-components'

export const Card = styled.div`
  display: flex;
  margin-top: 2rem;
  flex-direction: column;
  border: 1px solid #cbd5e1;
  border-radius: 1rem;
  background: white;
  gap: 1rem;
  padding: 2rem 1rem;

  .title {
    font-size: 1.2rem;
    color: var(--c-gray-6);
    font-weight: bold;
    margin: 0;
  }
`;

