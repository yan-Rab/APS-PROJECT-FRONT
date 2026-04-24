import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 18vw;
  height: auto;
  max-width: 350px;
  min-width: 255px;
  background-color: #ffffff;
  border-right: 2px solid #e2e8f0;

  .first {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .last {
    display: flex;
    height: 100%;
    justify-content: flex-end;
    flex-direction: column;
  }

  .logo-box {
    display: flex;
    border-bottom: 2px solid #e2e8f0;
    padding: 1rem;
    gap: 0.5rem;

    .title {
      color: #475569;
      font-size: 1.3rem;
    }
  }

  .items-box {
    display: flex;
    flex-direction: column;
    padding: 1rem;
    gap: 1rem;
  }

  .user-box {
    display: flex;
    padding: 1rem 1rem;
    border-radius: 8px;
    margin: 1rem;
    gap: 1rem;
    background-color: #F1F5F9;

    .initials {
      width: 60px;
      height: 60px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      background-color: #DBEAFE;
      color: #1D4ED8;
      font-size: 1.3rem;
      font-weight: bold;
    }

    .data {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;

      .title {
        color: var(--c-gray-6);
        margin: 0;
        font-size: 1rem;
      }

      .text {
        margin: 0;
        color: var(--c-gray-5);
      }
    }
  }

  .logout {
    display: flex;
    align-items: center;
    padding: 1rem 2rem;
    gap: 1rem;
    background-color: transparent;
    color: #475569;
    font-size: 1rem;
    border: 0;
    cursor: pointer;
    justify-self: flex-end;
  }

  .logout:hover{
    opacity: 0.9;
  }
`;

export const Item = styled.div<{isSelected: boolean}>`
  display: flex;
  padding: 0.5rem 1rem;
  gap: 1rem;
  height: 40px;
  font-size: 1rem;
  cursor: pointer;
  align-items: center;
  transition-duration: 0.6s;
  border-radius: 1rem;
  background-color: ${(props) => props.isSelected ? '#f0fdfa' : 'transparent'};

  .title {
    color: ${(props) => props.isSelected ? '#0f766e' : '#475569'};
    transition-duration: 0.4s;
  }

  &:hover{
    background-color: ${props => props.isSelected ? '#f0fdfa' : 'var(--c-gray-7)'};
  }
`;
