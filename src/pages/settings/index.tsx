import React, { useEffect, useState } from 'react'
import { Container, Form } from './styles'
import { Card } from '../../components/styles'
import TextField from '@mui/material/TextField'
import { fetchInstitutionOptions, fetchProfile, updateProfile } from '../../services/api'
import { useProfile } from '../../hooks/useProfile'
import toast from 'react-hot-toast'
import type { IProfile } from '../../context/profile/ProfileContext'
import { buildFullName, splitFullName } from '../../utils'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import type { IUpdateProfile } from '../../services/types'
import Button from '@mui/material/Button'

export default function Settings() {
  const { profile } = useProfile()
  const [form, setForm] = useState<IProfile>({
    id: null,
    birth_date: '',
    description: '',
    phone: '',
    profile_image: '',
    institution: null,
    full_name: '',
    specialty: '',
    crm: '',
    user: {
      id: null,
      email: '',
    }
  })

  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingInstitutionOptions, setIsLoadingInstitutionOptions] = useState(false)
  const [isLoadingUpdateProfile, setIsLoadingUpdateProfile] = useState(false)
  const [institutionOptions, setInstitutionOptions] = useState([])

  useEffect(() => {
    if (profile.id)
      loadProfile(profile.id)
  }, [profile.id])

  useEffect(() => {
    loadInstitutionOptions()
  }, [])

  async function loadProfile(profile_id: number) {
    try {
      setIsLoading(true)
      const data = await fetchProfile(profile_id)
      setForm(data)
    } catch (err) {
      toast.error('Erro ao tentar carregar Perfil')
    }
    finally {
      setIsLoading(false)
    }
  }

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

  function validateUpdate(){
    const data: IUpdateProfile = {}
    if(form.birth_date != profile.birth_date)
      data['birth_date'] = form.birth_date
    if(form.full_name != profile.full_name)
      data['full_name'] = form.full_name
    if(form.crm != profile.crm)
      data['crm'] = form.crm
    if(form.description != profile.description)
      data['description'] = form.description
    if(form.institution != profile.institution)
      data['institution'] = form.institution
    if(form.phone != profile.phone)
      data['phone'] = form.phone
    if(form.specialty != profile.specialty)
      data['specialty'] = form.specialty
    if(form.profile_image != form.profile_image)
      data['profile_image'] = form.profile_image

    return data
  }


  async function handleUpdateProfile() {
    if(!profile.id) return
    const data = validateUpdate()
    try {
      setIsLoadingUpdateProfile(true)
      const response = await updateProfile(profile.id, data)
      toast.success('Perfil atualizado com sucesso!')
    } catch (error) {
      console.log(error)
      toast.error('Erro ao tentar atualizar Perfil')
    }
    finally {
      setIsLoadingUpdateProfile(false)
    }
  }

  function handleChangeInput(e){
    e.preventDefault()
    setForm({...form, [e.target.name]: e.target.value})
  }

  return (
    <Container>
      <strong className='h1'>Configurações</strong>
      <p className='text'>Gerencie suas preferências e informações profissionais.</p>

      <Card>
        <strong className='title'>Informações Profissionais</strong>

        <Form>
          <div className='groups'>
            <div className='group'>
              <label>Nome Completo</label>
              <TextField type='text' name='full_name' size='small' value={form.full_name} onChange={handleChangeInput}/>
            </div>

            <div className='group'>
              <label>Email institucional</label>
              <TextField type='email' size='small' name='email' value={form.user.email} onChange={(e) => {
                setForm({...form, user: {...form.user, email: e.target.value}})
              }}/>
            </div>
          </div>

          <div className='groups'>
            <div className='group'>
              <label>CRM</label>
              <TextField type='text' size='small' name='crm' value={form.crm} onChange={handleChangeInput}/>
            </div>

            <div className='group'>
              <label>Especialidade</label>
              <TextField type='text' size='small' name='specialty' value={form.specialty} onChange={handleChangeInput} />
            </div>
          </div>

          <div className='groups'>
            <div className='group'>
              <label>Instituição</label>
              <Select
                size='small'
                name='institution'
                value={String(form.institution)}
                onChange={handleChangeInput}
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
              <label>Telefone</label>
              <TextField type='text' size='small' name='phone' value={form.phone} onChange={handleChangeInput}/>
            </div>
          </div>

          <div className='groups'>
            <div className='group'>
              <label>Resumo profissional</label>
              <TextField multiline minRows={4} name='description' value={form.description} onChange={handleChangeInput}/>
            </div>
          </div>
          
          <Button 
          loading={isLoadingUpdateProfile} 
          variant="contained" 
          onClick={() => handleUpdateProfile()}>
            Salvar alterações
          </Button>
        </Form>
      </Card>
    </Container>
  )
}