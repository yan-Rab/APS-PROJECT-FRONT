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


export const DashboardCard = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  border-radius: 8px;
  width: 100%;
  max-width: 300px;
  height: 150px;
  background: white;
  border: 1px solid #F1F5F9;
  box-shadow: 2px 2px 2px #F1F5F9;

  .icon-box {
    border-radius: 6px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 35px;
    height: 35px;
    padding: 0.5rem;
    background-color: #F0FDFA;
  }

  .legend {
    color: var(--c-gray-5);
    margin-top: 1rem;
    margin-bottom: 0;
    font-size: 0.9rem;
  }

  .value {
    color: var(--c-gray-6);
    margin: 0;
    font-size: 1.4rem;
  }
`

export const NewDiagnosis = styled.div`
  display: flex;
  margin-top: 2rem;
  align-items: center;
  gap: 1rem;
  background: linear-gradient(to right, var(--c-green), #0F766E);
  border-radius: 12px;
  height: 50px;
  padding: 2rem;

  .icon-box {
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 40px;
    height: 40px;
    padding: 1rem;
    background-color: #0F766E;
    opacity: 0.4;
  }

  .title {
    color: white;
    font-weight: bold;
    font-size: 1.3rem;
    margin: 0;
  }

  .text {
    color: #CCFBF1;
    font-size: 1rem;
    margin: 0;
  }

  .button {
    border-radius: 6px;
    color: white;
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    height: 50px;
    font-size: 1rem;
    background-color: white;
    transition-duration: 0.4s;
    width: max-content;
    padding: 0.5rem 1rem;
    color: var(--c-green);
    font-weight: bold;
    border: 0;
  }

  .button:hover{
    opacity: 0.8;
  }
`

export const ChartCard = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 2rem;
  width: 100%;
  padding: 2rem;
  background: white;
  border: 1px solid #F1F5F9;
  box-shadow: 2px 2px 2px #F1F5F9;

  .title {
    color: var(--c-gray-6);
    margin: 0;
    font-size: 1.2rem;
    font-weight: bold;
  }

  .text {
    color: var(--c-gray-5);
    font-size: 1rem;
  }
`