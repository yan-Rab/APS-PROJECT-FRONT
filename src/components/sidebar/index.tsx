import React from 'react'
import { useNavigate } from 'react-router';
import { MdDashboard } from "react-icons/md";
import { RiFullscreenExitLine } from "react-icons/ri";
import { MdHistory } from "react-icons/md";
import { IoSettingsSharp } from "react-icons/io5";
import { CiWavePulse1 } from "react-icons/ci";

import { RxExit } from "react-icons/rx";

import { logout } from '../../services/api';

import { Container, Item } from './styles'
import type { IconType } from 'react-icons';
import { useProfile } from '../../hooks/useProfile';

export function SideBar() {
  const { profile } = useProfile()
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  function renderItem(tab: string, Icon: IconType, title: string) {
    const isSelected = window.location.pathname.includes(tab)
    return (
      <Item
        className='item'
        isSelected={isSelected}
        onClick={() => navigate(tab)}>
        <Icon size={26} color={isSelected ? 'var(--c-green)' : '#94A3B8'} />
        <span className='title'>{title}</span>
      </Item>
    )
  }


  return (
    <Container>
      <div className='first'>
        <section className='logo-box'>
          <CiWavePulse1 color='#0f766e' size={36} />
          <strong className='title'>UPX LABS IA</strong>
        </section>
        <div className='items-box'>
          {renderItem('/dashboard', MdDashboard, 'Dashboard')}
          {renderItem('/diagnosis', RiFullscreenExitLine, 'Novo Diagnóstico')}
          {renderItem('/history', MdHistory, 'Histórico de Exames')}
          {renderItem('/settings', IoSettingsSharp, 'Configurações')}
        </div>
      </div>
      <div className='last'>
        <section className='user-box'>
          <span className='initials'>JS</span>
          <div className='data'>
            <strong className='title'>Dr. {profile.full_name || '---'}</strong>
            <p className='text'>CRM 12345-SP</p>
          </div>
        </section>
        <button onClick={handleLogout} className='logout'><RxExit size={26} /> Sair do Sistema</button>;
      </div>
    </Container>
  )
}