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
import Skeleton from '@mui/material/Skeleton'
import Box from '@mui/material/Box'
import { examClassificationColors } from '../../utils'

type Exam = {
  id: number
  patient: { id: number; full_name: string }
  institution: { id: number; name: string }
  profile: { id: number; full_name: string }
  confidence: number | null
  classification: string | null
  created_at: string
  image: string | null
}

const CLASSIFICATION_LABEL: Record<string, string> = {
  benign: 'Benigno',
  malignant: 'Maligno',
  normal: 'Normal',
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatConfidence(value: number | null) {
  if (value === null || value === undefined) return '---'
  return `${(value * 100).toFixed(1)}%`
}

function TableRowSkeleton() {
  return (
    <TableRow>
      {Array.from({ length: 8 }).map((_, i) => (
        <TableCell key={i} align="center">
          <Skeleton variant="text" width="80%" sx={{ margin: '0 auto' }} />
        </TableCell>
      ))}
    </TableRow>
  )
}

function EmptyState() {
  const navigate = useNavigate()
  return (
    <TableRow>
      <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
        <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
          <p style={{ color: '#6b7280', fontSize: 15 }}>Nenhum exame encontrado.</p>
          <button
            onClick={() => navigate('/diagnosis')}
            style={{
              marginTop: 8,
              padding: '6px 16px',
              background: '#0f766e',
              color: 'white',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            + Novo Diagnóstico
          </button>
        </Box>
      </TableCell>
    </TableRow>
  )
}

const PAGE_SIZE = 10

export default function History() {
  const { profile } = useProfile()
  const [searchParams, setSearchParams] = useSearchParams()
  const [examList, setExamList] = useState<Exam[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [search, setSearch] = useState(searchParams.get('search') || '')

  const navigate = useNavigate()

  const currentPage = Number(searchParams.get('page') || '1')
  const totalPages = Math.ceil(totalCount / PAGE_SIZE)

  useEffect(() => {
    async function handleFetchExamList() {
      if (!profile.id) return
      try {
        setIsLoading(true)
        const filters = Object.fromEntries(searchParams.entries())
        const data = await fetchExamList({ profile: profile.id, ...filters })
        // suporta tanto resposta paginada { count, results } quanto array simples
        if (Array.isArray(data)) {
          setExamList(data)
          setTotalCount(data.length)
        } else {
          setExamList(data.results)
          setTotalCount(data.count)
        }
      } catch (error) {
        toast.error('Erro ao tentar carregar histórico de Exames')
      } finally {
        setIsLoading(false)
      }
    }
    handleFetchExamList()
  }, [profile.id, searchParams.toString()])

  function handleSearch() {
    if (search) {
      searchParams.set('search', search)
    } else {
      searchParams.delete('search')
    }
    searchParams.delete('page')
    setSearchParams(searchParams)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSearch()
  }

  function handlePageChange(_: React.ChangeEvent<unknown>, page: number) {
    searchParams.set('page', String(page))
    setSearchParams(searchParams)
  }

  function handleDownload(exam: Exam) {
    if (!exam.image) {
      toast.error('Este exame não possui imagem para download.')
      return
    }
    const link = document.createElement('a')
    link.href = exam.image
    link.download = `exame_${exam.id}_${exam.patient.full_name}.jpg`
    link.click()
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
        <Fab color="info" size='small' aria-label="search" sx={{ marginRight: 1 }} onClick={handleSearch}>
          <FaSearch size={22} />
        </Fab>
      </section>

      <TableContainer component={Paper} sx={{ marginTop: 3 }}>
        <Table sx={{ minWidth: 650 }} aria-label="exam list">
          <TableHead>
            <TableRow>
              <TableCell align='center'>ID</TableCell>
              <TableCell align="left">Paciente</TableCell>
              <TableCell align="center">Data do Exame</TableCell>
              <TableCell align="center">Instituição</TableCell>
              <TableCell align="center">Classificação</TableCell>
              <TableCell align="center">Confiança</TableCell>
              <TableCell align="left">Médico</TableCell>
              <TableCell align="center">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              Array.from({ length: PAGE_SIZE }).map((_, i) => <TableRowSkeleton key={i} />)
            ) : examList.length === 0 ? (
              <EmptyState />
            ) : (
              examList.map((exam) => (
                <TableRow
                  key={exam.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell align='center'>{exam.id}</TableCell>
                  <TableCell>{exam.patient?.full_name || '---'}</TableCell>
                  <TableCell align="center">{formatDate(exam.created_at)}</TableCell>
                  <TableCell align="center">{exam.institution?.name || '---'}</TableCell>
                  <TableCell align="center">
                    <Chip
                      color={examClassificationColors[exam.classification ?? ''] ?? 'default'}
                      label={CLASSIFICATION_LABEL[exam.classification ?? ''] ?? '---'}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      color={exam.confidence !== null ? 'primary' : 'default'}
                      label={formatConfidence(exam.confidence)}
                    />
                  </TableCell>
                  <TableCell align="left">{exam.profile?.full_name || '---'}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Visualizar" arrow>
                      <Fab
                        color="success"
                        size='small'
                        aria-label="view"
                        sx={{ marginRight: 1 }}
                        onClick={() => navigate(`/exams/${exam.id}`)}
                      >
                        <FaEye size={26} />
                      </Fab>
                    </Tooltip>

                    <Tooltip title="Download da Imagem" arrow>
                      <span>
                        <Fab
                          color="secondary"
                          size='small'
                          aria-label="download"
                          disabled={!exam.image}
                          onClick={() => handleDownload(exam)}
                        >
                          <FaDownload size={20} />
                        </Fab>
                      </span>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {totalPages > 1 && (
        <Pagination
          count={totalPages}
          page={currentPage}
          onChange={handlePageChange}
          color='primary'
          sx={{ marginTop: 3, alignSelf: 'end' }}
        />
      )}
    </Container>
  )
}