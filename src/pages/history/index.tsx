import React, { useEffect, useState } from 'react'
import { IoMdAdd } from "react-icons/io"
import { Container } from './styles'
import { useNavigate, useSearchParams } from 'react-router'
import { FaDownload, FaSearch } from "react-icons/fa"
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import { useProfile } from '../../hooks/useProfile'
import { fetchExamList } from '../../services/api'
import toast from 'react-hot-toast'
import { FaEye } from "react-icons/fa"
import Fab from '@mui/material/Fab'
import Tooltip from '@mui/material/Tooltip'
import Pagination from '@mui/material/Pagination'
import TextField from '@mui/material/TextField'
import Chip from '@mui/material/Chip'
import { examClassificationColors } from '../../utils'

type ExamList = Array<{
  id: number,
  patient: { id: number, full_name: string }
  institution: { id: number, name: string }
  profile: { id: number, full_name: string }
  confidence: number
  classification: string
  created_at: string
}>

export default function History() {
  const { profile } = useProfile()
  const [searchParams, setSearchParams] = useSearchParams();
  const [examList, setExamList] = useState<ExamList>([])
  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  )

  const navigate = useNavigate()

  useEffect(() => {
    async function handleFetchExamList() {
      if (!profile.id) return
      try {
        const filters = Object.fromEntries(searchParams.entries());
        const data = await fetchExamList({ profile: profile.id, ...filters })
        setExamList(data)
      } catch (error) {
        toast.error('Erro ao tentar carregar histórico de Exames')
      }
    }
    handleFetchExamList()
  }, [profile.id, searchParams.toString()])

  function handleSearch() {
    if (search) {
      searchParams.set("search", search);
    } else {
      searchParams.delete("search");
    }
    setSearchParams(searchParams);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }

  return (
    <Container>
      <section className='header'>
        <div>
          <strong className='h1'>Histórico de Exames</strong>
          <p className='text'>Visualize e gerencie os diagnósticos realizados.</p>
        </div>

        <button className='new-diagnosis' onClick={() => navigate('/diagnosis')}>
          <IoMdAdd size={20} color='white' /> Novo Diagnóstico
        </button>
      </section>

      <section className='search-container'>
        <TextField
          sx={{ width: 400 }}
          label="Pesquisar"
          size='small'
          onKeyDown={handleKeyDown}
          placeholder='Pesquise por Nome/ID do Paciente'
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Fab color="info" size='small' aria-label="eye" sx={{ marginRight: 1 }} onClick={handleSearch}>
          <FaSearch size={22} />
        </Fab>

      </section>

      <TableContainer component={Paper} sx={{ marginTop: 3 }}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align='center'>ID Exame</TableCell>
              <TableCell align="left">Paciente</TableCell>
              <TableCell align="center">Data do Exame</TableCell>
              <TableCell align="center">Instituição</TableCell>
              <TableCell align="center">Classificação(g)</TableCell>
              <TableCell align="center">Confiança(g)</TableCell>
              <TableCell align="left">Médico</TableCell>
              <TableCell align="center">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {examList.map((exam) => (
              <TableRow
                key={exam.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell align='center'>
                  {exam.id || '---'}
                </TableCell>
                <TableCell>
                  {exam.patient.full_name || '---'}
                </TableCell>
                <TableCell align="center">{exam.created_at}</TableCell>
                <TableCell align="center">{exam.institution.name || '---'}</TableCell>
                <TableCell align="center">
                  <Chip color={examClassificationColors[exam.classification ?? '---']} label={exam.classification || '---'} />
                </TableCell>
                <TableCell align="center">
                  <Chip color={exam.confidence ? 'primary' : 'default'} label={exam.confidence || '---'} />
                </TableCell>
                <TableCell align="left">{exam.profile.full_name || '---'}</TableCell>
                <TableCell align="center">
                  <Tooltip title="Visualizar" arrow>
                    <Fab color="success" size='small' aria-label="eye" sx={{ marginRight: 1 }}>
                      <FaEye size={26} />
                    </Fab>
                  </Tooltip>

                  <Tooltip title="Download" arrow>
                    <Fab color="secondary" size='small' aria-label="image">
                      <FaDownload size={20} />
                    </Fab>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

      </TableContainer>

      <Pagination count={10} color='primary' sx={{ marginTop: 3, alignSelf: 'end' }} />
    </Container>
  )
}