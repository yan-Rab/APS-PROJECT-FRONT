import React, { useEffect, useState } from 'react'
import { Card, Container, Form, NavBar, Tab } from './styles'
import { CustomDropzone } from '../../components/dropzone'
import { FaUsers } from "react-icons/fa"
import { AiOutlineUsergroupAdd } from "react-icons/ai"

import { CiWavePulse1 } from 'react-icons/ci'
import { FaImage } from "react-icons/fa"
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import { createExam, createPatient, fetchInstitutionOptions, fetchPatientsOptions, getCitiesByState, getStates } from '../../services/api'
import toast from 'react-hot-toast'
import Button from '@mui/material/Button'
import Autocomplete from '@mui/material/Autocomplete'
import type { IPatientOptions } from '../../services/types'
import CircularProgress from '@mui/material/CircularProgress'
import { useProfile } from '../../hooks/useProfile'

type examState = {
  description: string,
  institution: number | null,
  patient: {
    id: number | null
    full_name: string
  }
}

export default function Diagnosis() {
  const { profile } = useProfile()
  
  const [acceptedFiles, setAcceptedFiles] = useState([])
  const [tab, setTab] = useState<'select' | 'new'>('select')
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [isLoadingCreatePatient, setIsLoadingCreatePatient] = useState(false)
  const [isLoadingUpdatePatient, setIsLoadingUpdatePacient] = useState(false)
  const [openSearch, setOpenSearch] = React.useState(false)
  const [patientOptions, setPatientOptions] = React.useState<IPatientOptions[]>([])
  const [isLoadingInstitutionOptions, setIsLoadingInstitutionOptions] = useState(false)
  const [institutionOptions, setInstitutionOptions] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [exam, setExam] = useState<examState>({
    description: '',
    institution: null,
    patient: {
      id: null,
      full_name: ''
    }
  })
  const [search, setSearch] = useState('')
  const [loading, setLoading] = React.useState(false)
  const [form, setForm] = useState({
    full_name: '',
    cpf: '',
    birth_date: '',
    gender: '',
    email: '',
    phone: '',
    street: '',
    number: '',
    neighborhood: '',
    city: '',
    state: '',
    zip_code: '',
    institution: null
  })

  useEffect(() => {
    async function handleGetStates() {
      try {
        const data = await getStates()
        setStates(data)
      } catch (error) {
        toast.error('Erro ao tentar carregar Estados!')
      }
    }
    handleGetStates()
  }, [])

  useEffect(() => {
    async function handleGetCities() {
      if (!form.state) return
      try {
        const data = await getCitiesByState(form.state)
        setCities(data)
      } catch (error) {
        toast.error('Erro ao tentar carregar Cidades!')
      }
    }
    handleGetCities()
  }, [form.state])

  useEffect(() => {
    loadInstitutionOptions()
  }, [])

  useEffect(() => {
    if (tab == 'new' && form.institution)
      handleFetchPatientOptions(form.institution)
    else if (exam.institution)
      handleFetchPatientOptions(exam.institution)
  }, [form.institution, exam.institution])

  useEffect(() => {
    if (!exam.institution) return

    // 🔥 evita rodar quando acabou de selecionar
    if (!search) return

    const timeout = setTimeout(() => {
      handleFetchPatientOptions(exam.institution)
    }, 300)

    return () => clearTimeout(timeout)
  }, [search])

  async function loadInstitutionOptions() {
    try {
      setIsLoadingInstitutionOptions(true)
      const data = await fetchInstitutionOptions()
      setInstitutionOptions(data)
    } catch (error) {
      toast.error('Erro ao tentar carregar Instituições')
    }
    finally {
      setIsLoadingInstitutionOptions(false)
    }
  }


  async function handleCreatePatient() {
    try {
      setIsLoadingCreatePatient(true)
      const response = await createPatient(form)
      toast.success('Paciente registrado com sucesso!')
    } catch (error) {
      toast.error('Erro ao tentar registrar Paciente')
    }
    finally {
      setIsLoadingCreatePatient(false)
    }
  }

  function handleFormChangeInput(e) {
    e.preventDefault()
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleExamChangeInput(e) {
    e.preventDefault()
    setExam({ ...exam, [e.target.name]: e.target.value })
  }

  const renderPatientForm = () => {
    return (
      <section className='form-box'>
        <div className='group'>
          <label>Instituição</label>
          <Select
            sx={{ width: '100%' }}
            size='small'
            required
            name='institution'
            value={String(form.institution)}
            onChange={handleFormChangeInput}
            label="institution">
            <MenuItem value="">
              <em>---</em>
            </MenuItem>
            {institutionOptions.map(institution => (
              <MenuItem value={institution.id}>{institution.name}</MenuItem>
            ))}
          </Select>
        </div>

        <div className='group'>
          <label>Nome Completo</label>
          <TextField type='text' name='full_name' size='small' value={form.full_name} onChange={handleFormChangeInput} />
        </div>

        <div className='group'>
          <label>CPF</label>
          <TextField type='text' name='cpf' size='small' value={form.cpf} onChange={handleFormChangeInput} />
        </div>

        <div className='group'>
          <label>E-mail</label>
          <TextField type='email' name='email' size='small' value={form.email} onChange={handleFormChangeInput} />
        </div>

        <div className='group'>
          <label>Telefone</label>
          <TextField type='text' name='phone' size='small' value={form.phone} onChange={handleFormChangeInput} />
        </div>

        <div className='group'>
          <label>Data de Nascimento</label>
          <TextField type='date' name='birth_date' size='small' value={form.birth_date} onChange={handleFormChangeInput} />
        </div>

        <div className='group'>
          <label>Gênero</label>
          <Select
            size='small'
            name='gender'
            value={form.gender}
            onChange={handleFormChangeInput}
            label="gender">
            <MenuItem value="">
              <em>---</em>
            </MenuItem>
            <MenuItem value='male'>Masculino</MenuItem>
            <MenuItem value='female'>Feminino</MenuItem>
            <MenuItem value='other'>Outro</MenuItem>
          </Select>
        </div>

        <div className='group'>
          <label>Rua</label>
          <TextField type='text' name='street' size='small' value={form.street} onChange={handleFormChangeInput} />
        </div>

        <div className='group'>
          <label>Número</label>
          <TextField type='text' name='number' size='small' value={form.number} onChange={handleFormChangeInput} />
        </div>

        <div className='group'>
          <label>Bairro</label>
          <TextField type='text' name='neighborhood' size='small' value={form.neighborhood} onChange={handleFormChangeInput} />
        </div>

        <div className='group'>
          <label>Estado</label>
          <Select
            size='small'
            name='state'
            value={String(form.state)}
            onChange={handleFormChangeInput}
            label="state">
            <MenuItem value="">
              <em>---</em>
            </MenuItem>
            {states.map(state => (
              <MenuItem value={String(state.sigla)}>{state.nome}</MenuItem>
            ))}
          </Select>
        </div>

        <div className='group'>
          <label>Cidade</label>
          <Select
            size='small'
            name='city'
            value={form.city}
            onChange={handleFormChangeInput}
            label="city">
            <MenuItem value="">
              <em>---</em>
            </MenuItem>
            {cities.map(city => (
              <MenuItem value={city.id}>{city.nome}</MenuItem>
            ))}
          </Select>
        </div>

        <span>
          <Button
            loading={isLoadingCreatePatient}
            variant="contained"
            onClick={() => handleCreatePatient()}>
            Registrar Paciente
          </Button>
        </span>
      </section>
    )
  }

  async function handleFetchPatientOptions(institution: number | null) {
    if (!institution) return

    setOpenSearch(true)

    setLoading(true)
    const data = await fetchPatientsOptions({institution}) // For demo purposes.
    setLoading(false)

    setPatientOptions(data)
  }

  const handleClose = () => {
    setOpenSearch(false)
    setPatientOptions([])
  }

  const renderPatientSelect = () => {
    return (
      <section className='form-box'>
        <div className='groups'>
          <div className='group'>
            <label>Instituição</label>
            <Select
              sx={{ width: '100%' }}
              size='small'
              required
              name='institution'
              value={String(exam.institution)}
              onChange={handleExamChangeInput}
              label="institution">
              <MenuItem value="">
                <em>---</em>
              </MenuItem>
              {institutionOptions.map(institution => (
                <MenuItem value={institution.id}>{institution.name}</MenuItem>
              ))}
            </Select>
          </div>
          
          <Autocomplete
            sx={{ width: '100%'}}
            size='small'
            value={exam.patient}
            onChange={(event, newValue) => {
              setExam(prev => ({
                ...prev,
                patient: newValue || { id: null, full_name: ''}
              }))
              setSearch(newValue?.full_name || '')
            }}
            inputValue={search}
            onInputChange={(event, newInputValue, reason) => {
              if (reason === 'input') setSearch(newInputValue)
              if (reason === 'clear') setSearch('')
            }}
            options={patientOptions}
            onClose={handleClose}
            getOptionLabel={(option) => option.full_name}
            isOptionEqualToValue={(option, value) => option.id === value?.id}
            renderInput={(params) => (
              <TextField {...params} label="Pesquisar Pacientes" />
            )}
          />
        </div>

        <div className='group'>
          <label>Observações Clínicas</label>
          <TextField
            multiline
            minRows={4}
            sx={{width: '100%'}}
            name='description'
            value={exam.description}
            onChange={handleExamChangeInput} />
        </div>

        <span>
          <Button
            loading={isLoadingCreatePatient}
            variant="contained"
            onClick={() => handleRegisterExam()}>
            Registrar Exame
          </Button>
        </span>
      </section>
    )
  }

  async function handleRegisterExam() {
    const data = new FormData()
    console.log(acceptedFiles)
    data.append('image', acceptedFiles[0])
    data.append('institution', String(exam.institution))
    data.append('patient', String(exam.patient.id))
    data.append('profile', String(profile.id))
    data.append('description', exam.description)

    try {
      await createExam(data)
      toast.success('Exame registrado com sucesso!')
    }catch(error){
      toast.error('Erro ao tentar registrar Exame!')
    }
  }

  return (
    <Container>
      <Form>
        <strong className='title'>Novo Diagnóstico</strong>
        <p className='text'>Faça upload de uma imagem de ultrassom mamário para análise por IA.</p>

        <Card>
          <strong className='title'>Imagem de Ultrassom</strong>

          <CustomDropzone setAcceptedFiles={setAcceptedFiles} />
          {acceptedFiles.map(file => (
            <a href={file.path} download className='link-img' key={file.path}><FaImage size={20} color='#0f766e' />{file.name}</a>
          ))}
        </Card>

        <Card>
          <strong className='title'>Dados do Paciente</strong>

          <NavBar>
            <Tab isActive={tab === 'select'} onClick={() => setTab('select')}>
              <FaUsers size={25} /> Paciente Existente
            </Tab>
            <Tab isActive={tab === 'new'} onClick={() => setTab('new')}>
              <AiOutlineUsergroupAdd size={25} />
              Novo Paciente
            </Tab>
          </NavBar>

          {tab == 'new' ? (
            renderPatientForm()
          ) : (
            renderPatientSelect()
          )}
        </Card>
      </Form>

      <div className='right'>
        <CiWavePulse1 color='var(--c-gray-5)' size={90} />
        <p>Faça o upload de uma imagem e clique em analisar para ver </p>
        <p>os resultados do diagnóstico aqui.</p>
      </div>
    </Container>
  )
}