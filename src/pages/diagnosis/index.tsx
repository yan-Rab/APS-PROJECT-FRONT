import React, { useEffect, useState } from 'react'
import { Card, Container, Form, NavBar, Tab, ResultPanel, EmptyResult, ResultCard } from './styles'
import { CustomDropzone } from '../../components/dropzone'
import { FaUsers, FaImage, FaCheckCircle, FaTimesCircle } from "react-icons/fa"
import { AiOutlineUsergroupAdd } from "react-icons/ai"
import { CiWavePulse1 } from 'react-icons/ci'
import { MdOutlineImage, MdPerson } from 'react-icons/md'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import {
  createAndClassifyExam,
  createPatient,
  fetchInstitutionOptions,
  fetchPatientsOptions,
  getCitiesByState,
  getStates
} from '../../services/api'
import toast from 'react-hot-toast'
import Button from '@mui/material/Button'
import Autocomplete from '@mui/material/Autocomplete'
import type { IPatientOptions } from '../../services/types'
import { useProfile } from '../../hooks/useProfile'
import type { examState, IExamResult } from './types'
import { useNavigate } from 'react-router'

const INITIAL_EXAM: examState = {
  description: '',
  institution: null,
  patient: { id: null, full_name: '' }
}

const INITIAL_FORM = {
  full_name: '', cpf: '', birth_date: '', gender: '',
  email: '', phone: '', street: '', number: '',
  neighborhood: '', city: '', state: '', zip_code: '',
  institution: null
}

const CLASSIFICATION_LABEL = { benign: 'Benigno', malignant: 'Maligno' }

export default function Diagnosis() {
  const { profile } = useProfile()
  const navigate = useNavigate()

  const [acceptedFiles, setAcceptedFiles] = useState<File[]>([])
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [tab, setTab] = useState<'select' | 'new'>('select')
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [isLoadingCreatePatient, setIsLoadingCreatePatient] = useState(false)
  const [isLoadingExam, setIsLoadingExam] = useState(false)
  const [patientOptions, setPatientOptions] = useState<IPatientOptions[]>([])
  const [isLoadingPatients, setIsLoadingPatients] = useState(false)
  const [isLoadingInstitutionOptions, setIsLoadingInstitutionOptions] = useState(false)
  const [institutionOptions, setInstitutionOptions] = useState([])
  const [exam, setExam] = useState<examState>(INITIAL_EXAM)
  const [search, setSearch] = useState('')
  const [examResult, setExamResult] = useState<IExamResult | null>(null)
  const [form, setForm] = useState(INITIAL_FORM)

  useEffect(() => {
    getStates().then(setStates).catch(() => toast.error('Erro ao carregar estados'))
    loadInstitutionOptions()
  }, [])

  useEffect(() => {
    if (!form.state) return
    getCitiesByState(form.state).then(setCities).catch(() => toast.error('Erro ao carregar cidades'))
  }, [form.state])

  useEffect(() => {
    if (tab === 'new' && form.institution) handleFetchPatientOptions(form.institution)
    else if (exam.institution) handleFetchPatientOptions(exam.institution)
  }, [form.institution, exam.institution])

  useEffect(() => {
    if (!exam.institution || !search) return
    const t = setTimeout(() => handleFetchPatientOptions(exam.institution), 300)
    return () => clearTimeout(t)
  }, [search])

  useEffect(() => {
    if (acceptedFiles.length === 0) { setImagePreview(null); return }
    const url = URL.createObjectURL(acceptedFiles[0])
    setImagePreview(url)
    return () => URL.revokeObjectURL(url)
  }, [acceptedFiles])

  async function loadInstitutionOptions() {
    try {
      setIsLoadingInstitutionOptions(true)
      setInstitutionOptions(await fetchInstitutionOptions())
    } catch { toast.error('Erro ao carregar instituições') }
    finally { setIsLoadingInstitutionOptions(false) }
  }

  async function handleFetchPatientOptions(institution: number | null) {
    if (!institution) return
    setIsLoadingPatients(true)
    const data = await fetchPatientsOptions({ institution })
    setIsLoadingPatients(false)
    setPatientOptions(data)
  }

  async function handleCreatePatient() {
    try {
      setIsLoadingCreatePatient(true)
      await createPatient(form)
      toast.success('Paciente registrado com sucesso!')
      setForm(INITIAL_FORM)
    } catch { toast.error('Erro ao registrar paciente') }
    finally { setIsLoadingCreatePatient(false) }
  }

  function handleFormChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleExamChange(e) {
    setExam(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function validateExam(): boolean {
    if (acceptedFiles.length === 0) { toast.error('Selecione uma imagem de ultrassom.'); return false }
    if (!exam.institution) { toast.error('Selecione uma instituição.'); return false }
    if (!exam.patient.id) { toast.error('Selecione um paciente.'); return false }
    return true
  }

  async function handleRegisterExam() {
    if (!validateExam()) return
    const data = new FormData()
    data.append('image', acceptedFiles[0])
    data.append('institution', String(exam.institution))
    data.append('patient', String(exam.patient.id))
    data.append('profile', String(profile.id))
    data.append('description', exam.description)
    try {
      setIsLoadingExam(true)
      const result = await createAndClassifyExam(data)
      setExamResult(result)
      toast.success('Exame registrado e classificado!')
      setExam(INITIAL_EXAM)
      setAcceptedFiles([])
      setSearch('')
    } catch { toast.error('Erro ao registrar exame!') }
    finally { setIsLoadingExam(false) }
  }

  const renderPatientForm = () => (
    <section className='form-box'>
      <div className='group'>
        <label>Instituição</label>
        <Select size='small' name='institution' value={String(form.institution ?? '')} onChange={handleFormChange}>
          <MenuItem value=""><em>Selecione</em></MenuItem>
          {institutionOptions.map(i => <MenuItem key={i.id} value={i.id}>{i.name}</MenuItem>)}
        </Select>
      </div>
      <div className='groups'>
        <div className='group'>
          <label>Nome Completo</label>
          <TextField size='small' name='full_name' value={form.full_name} onChange={handleFormChange} />
        </div>
        <div className='group'>
          <label>CPF</label>
          <TextField size='small' name='cpf' value={form.cpf} onChange={handleFormChange} />
        </div>
      </div>
      <div className='groups'>
        <div className='group'>
          <label>E-mail</label>
          <TextField size='small' type='email' name='email' value={form.email} onChange={handleFormChange} />
        </div>
        <div className='group'>
          <label>Telefone</label>
          <TextField size='small' name='phone' value={form.phone} onChange={handleFormChange} />
        </div>
      </div>
      <div className='groups'>
        <div className='group'>
          <label>Data de Nascimento</label>
          <TextField size='small' type='date' name='birth_date' value={form.birth_date} onChange={handleFormChange} InputLabelProps={{ shrink: true }} />
        </div>
        <div className='group'>
          <label>Gênero</label>
          <Select size='small' name='gender' value={form.gender} onChange={handleFormChange}>
            <MenuItem value=""><em>Selecione</em></MenuItem>
            <MenuItem value='male'>Masculino</MenuItem>
            <MenuItem value='female'>Feminino</MenuItem>
            <MenuItem value='other'>Outro</MenuItem>
          </Select>
        </div>
      </div>
      <div className='groups'>
        <div className='group'>
          <label>Estado</label>
          <Select size='small' name='state' value={String(form.state)} onChange={handleFormChange}>
            <MenuItem value=""><em>Selecione</em></MenuItem>
            {states.map(s => <MenuItem key={s.sigla} value={s.sigla}>{s.nome}</MenuItem>)}
          </Select>
        </div>
        <div className='group'>
          <label>Cidade</label>
          <Select size='small' name='city' value={form.city} onChange={handleFormChange}>
            <MenuItem value=""><em>Selecione</em></MenuItem>
            {cities.map(c => <MenuItem key={c.id} value={c.id}>{c.nome}</MenuItem>)}
          </Select>
        </div>
      </div>
      <div className='groups'>
        <div className='group'>
          <label>Rua</label>
          <TextField size='small' name='street' value={form.street} onChange={handleFormChange} />
        </div>
        <div className='group'>
          <label>Número</label>
          <TextField size='small' name='number' value={form.number} onChange={handleFormChange} />
        </div>
        <div className='group'>
          <label>Bairro</label>
          <TextField size='small' name='neighborhood' value={form.neighborhood} onChange={handleFormChange} />
        </div>
      </div>
      <Button loading={isLoadingCreatePatient} variant="contained" onClick={handleCreatePatient}
        sx={{ alignSelf: 'flex-start', background: '#0f766e', '&:hover': { background: '#0d6560' } }}>
        Registrar Paciente
      </Button>
    </section>
  )

  const renderPatientSelect = () => (
    <section className='form-box'>
      <div className='groups'>
        <div className='group'>
          <label>Instituição</label>
          <Select sx={{ width: '100%' }} size='small' name='institution' value={String(exam.institution ?? '')} onChange={handleExamChange}>
            <MenuItem value=""><em>Selecione</em></MenuItem>
            {institutionOptions.map(i => <MenuItem key={i.id} value={i.id}>{i.name}</MenuItem>)}
          </Select>
        </div>
        <Autocomplete
          sx={{ width: '100%' }}
          size='small'
          value={exam.patient}
          onChange={(_, newValue) => {
            setExam(prev => ({ ...prev, patient: newValue || { id: null, full_name: '' } }))
            setSearch(newValue?.full_name || '')
          }}
          inputValue={search}
          onInputChange={(_, val, reason) => {
            if (reason === 'input') setSearch(val)
            if (reason === 'clear') setSearch('')
          }}
          options={patientOptions}
          onClose={() => setPatientOptions([])}
          loading={isLoadingPatients}
          getOptionLabel={(o) => o.full_name}
          isOptionEqualToValue={(o, v) => o.id === v?.id}
          renderInput={(params) => <TextField {...params} label="Pesquisar paciente" />}
        />
      </div>

      <div className='group'>
        <label>Observações Clínicas</label>
        <TextField
          multiline minRows={4} sx={{ width: '100%' }}
          name='description' value={exam.description} onChange={handleExamChange}
          placeholder="Descreva achados clínicos relevantes..."
        />
      </div>

      <Button
        loading={isLoadingExam}
        variant="contained"
        onClick={handleRegisterExam}
        sx={{ alignSelf: 'flex-start', background: '#0f766e', '&:hover': { background: '#0d6560' } }}
      >
        Registrar e Analisar
      </Button>
    </section>
  )

  const renderResult = () => {
    if (!examResult) {
      return (
        <EmptyResult>
          <CiWavePulse1 className="empty-icon" color='#94a3b8' size={64} />
          <p>Registre um exame para ver o resultado da análise de IA aqui.</p>
        </EmptyResult>
      )
    }

    const isMalignant = examResult.classification === 'malignant'
    const confidencePct = (examResult.confidence * 100).toFixed(1)

    return (
      <ResultCard classification={examResult.classification}>
        {examResult.image && (
          <img className="result-image" src={examResult.image} alt="Imagem do exame" />
        )}

        <div className="result-body">
          <div className="result-badge">
            <div className="badge-icon">
              {isMalignant
                ? <FaTimesCircle size={20} color="#ef4444" />
                : <FaCheckCircle size={20} color="#10b981" />
              }
            </div>
            <span className="badge-label">{CLASSIFICATION_LABEL[examResult.classification]}</span>
          </div>

          <div className="confidence-bar-wrap">
            <div className="confidence-label">
              <span>Confiança do modelo</span>
              <strong>{confidencePct}%</strong>
            </div>
            <div className="confidence-bar">
              <div className="confidence-fill" style={{ width: `${confidencePct}%` }} />
            </div>
          </div>

          <div className="result-meta">
            <div className="meta-row">
              <strong>Paciente:</strong> {examResult.patient.full_name}
            </div>
            <div className="meta-row">
              <strong>Instituição:</strong> {examResult.institution.name}
            </div>
            <div className="meta-row">
              <strong>Data:</strong> {new Date(examResult.created_at).toLocaleDateString('pt-BR', {
                day: '2-digit', month: '2-digit', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
              })}
            </div>
          </div>

          <div className="result-actions">
            <button className="btn-primary" onClick={() => navigate(`/exams/${examResult.id}`)}>
              Ver detalhes
            </button>
            <button className="btn-ghost" onClick={() => setExamResult(null)}>
              Novo exame
            </button>
          </div>
        </div>
      </ResultCard>
    )
  }

  return (
    <Container>
      <Form>
        <strong className='page-title'>Novo Diagnóstico</strong>
        <p className='page-subtitle'>Faça upload de uma imagem de ultrassom mamário para análise por IA.</p>

        <Card>
          <div className="card-header">
            <div className="card-icon">
              <MdOutlineImage size={18} color="#0f766e" />
            </div>
            <strong className="card-title">Imagem de Ultrassom</strong>
          </div>

          <CustomDropzone setAcceptedFiles={setAcceptedFiles} />

          {imagePreview && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <img
                src={imagePreview}
                alt="Preview"
                style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <span className='link-img'>
                <FaImage size={14} color='#0f766e' />
                {acceptedFiles[0]?.name}
              </span>
            </div>
          )}
        </Card>

        <Card>
          <div className="card-header">
            <div className="card-icon">
              <MdPerson size={18} color="#0f766e" />
            </div>
            <strong className="card-title">Dados do Paciente</strong>
          </div>

          <NavBar>
            <Tab isActive={tab === 'select'} onClick={() => setTab('select')}>
              <FaUsers size={16} /> Paciente Existente
            </Tab>
            <Tab isActive={tab === 'new'} onClick={() => setTab('new')}>
              <AiOutlineUsergroupAdd size={18} /> Novo Paciente
            </Tab>
          </NavBar>

          {tab === 'new' ? renderPatientForm() : renderPatientSelect()}
        </Card>
      </Form>

      <ResultPanel>
        {renderResult()}
      </ResultPanel>
    </Container>
  )
}