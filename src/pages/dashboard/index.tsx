import React from 'react'
import { MdOutlineUploadFile } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa";
import { FiTarget } from "react-icons/fi";
import { GrUpload } from "react-icons/gr";

import { getFormatedDate } from '../../utils'
import { ChartCard, Container, DashboardCard, NewDiagnosis } from './styles'
import { useNavigate } from 'react-router';
import { LineChart } from '@mui/x-charts';

export default function Dashboard() {
  const today = new Date();
  const navigate = useNavigate()

  return (
    <Container>
      <strong className='h1'>Bem-vindo (a) de volta, Dr. João</strong>
      <p className='text'>{getFormatedDate(today)}</p>

      <section className='flex gap-2 mt-2'>
        <DashboardCard>
          <div className='space-between'>
            <span className='icon-box'><MdOutlineUploadFile size={30} color='var(--c-green)' /></span>
          </div>

          <p className='legend'>Exames realizados</p>
          <strong className='value'> 1.284</strong>
        </DashboardCard>

        <DashboardCard>
          <div className='space-between'>
            <span className='icon-box'><CiSearch size={30} color='var(--c-green)' /></span>
          </div>

          <p className='legend'>Taxa de detecção</p>
          <strong className='value'> 12.3%</strong>
        </DashboardCard>

        <DashboardCard>
          <div className='space-between'>
            <span className='icon-box'><FaRegClock size={30} color='var(--c-green)' /></span>
          </div>

          <p className='legend'>Exames Pendentes</p>
          <strong className='value'> 8</strong>
        </DashboardCard>

        <DashboardCard>
          <div className='space-between'>
            <span className='icon-box'><FiTarget size={30} color='var(--c-green)' /></span>
          </div>

          <p className='legend'>Precisão do Modelo</p>
          <strong className='value'> 94.7%</strong>
        </DashboardCard>

      </section>

      <NewDiagnosis>
        <span className='icon-box'>
          <GrUpload size={40} color='white' />
        </span>

        <div className='space-between w-100'>
          <div className='flex-col'>
            <strong className='title'>Iniciar Novo Diagnóstico</strong>
            <p className='text'>Faça upload de uma imagem de ultrassom para análise por IA.</p>
          </div>

          <button type='button' className='button' onClick={() => navigate('/diagnosis')}>Analisar Imagem</button>
        </div>
      </NewDiagnosis>

      <div className='flex space-between gap-2'>

      <ChartCard>
        <strong className='title'>Exames Realizados por Mês</strong>
        <p className='text'>Volume de diagnósticos no último semestre</p>

        <LineChart
          xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
          series={[
            {
              data: [2, 5.5, 2, 8.5, 1.5, 5],
            },
          ]}
          height={300}
        />

      </ChartCard>

      <ChartCard>
        <strong className='title'>Últimos Diagnósticos</strong>
      </ChartCard>
      </div>
    </Container>
  )
}