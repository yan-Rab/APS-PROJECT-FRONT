import React from 'react'
import { IoCloudUploadOutline } from "react-icons/io5";

import { useDropzone } from 'react-dropzone'
import { Container } from './styles'

export function CustomDropzone({setAcceptedFiles}: {setAcceptedFiles: (files: []) => void}) {
  const onDrop = (acceptedFiles) => {
    setAcceptedFiles(acceptedFiles)
  }

  const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop})

  return (
    <Container {...getRootProps()}>
      <input {...getInputProps()}/>
        <span className='circle'>
            <IoCloudUploadOutline size={40} color='var(--c-green)'/>
        </span>
        <strong className='title'>Arraste uma imagem ou clique para selecionar</strong>
        <p className='text'>Formatos aceitos: DICOM, PNG, JPG. Tamanho máximo: 50MB</p>
    </Container>
  )
}