import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  width: 100%;
  min-height: 100vh;
  background-color: #f0f4f8;
  padding: 2rem;
  gap: 2rem;
  align-items: flex-start;
`;

export const Form = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 0;

  .page-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 0.25rem 0;
    letter-spacing: -0.3px;
  }

  .page-subtitle {
    font-size: 0.9rem;
    color: #64748b;
    margin: 0 0 1.5rem 0;
  }

  .link-img {
    color: #0f766e;
    display: flex;
    gap: 0.4rem;
    align-items: center;
    font-size: 0.85rem;
  }

  .groups {
    display: flex;
    align-items: flex-end;
    flex-direction: row;
    gap: 1rem;
  }

  .group {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 0.4rem;

    label {
      color: #475569;
      font-size: 0.82rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }
  }
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: white;
  gap: 1.25rem;
  padding: 1.5rem;
  margin-bottom: 1.25rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);

  .card-header {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #f1f5f9;
  }

  .card-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: #f0fdf9;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .card-title {
    font-size: 0.95rem;
    color: #0f172a;
    font-weight: 700;
    margin: 0;
  }

  .form-box {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
  }
`;

export const NavBar = styled.div`
  display: flex;
  width: 100%;
  background-color: #f1f5f9;
  border-radius: 10px;
  height: 42px;
  padding: 5px;
  gap: 4px;
`;

export const Tab = styled.button<{ isActive: boolean }>`
  border-radius: 7px;
  background-color: ${props => props.isActive ? 'white' : 'transparent'};
  box-shadow: ${props => props.isActive ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'};
  padding: 0 12px;
  border: 0;
  width: 100%;
  font-weight: ${props => props.isActive ? '600' : '500'};
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.4rem;
  outline: none;
  cursor: pointer;
  font-size: 0.88rem;
  transition: all 0.2s ease;
  color: ${props => props.isActive ? '#0f766e' : '#94a3b8'};
`;

export const ResultPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 380px; 
  flex-shrink: 0;
  height: fit-content;
  position: sticky;
  min-height: 200px; 
  top: 2rem;
`;

export const EmptyResult = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 3rem 2rem;
  border: 2px dashed #cbd5e1;
  border-radius: 16px;
  width: 100%;
  background: white;
  min-height: 200px;     

  .empty-icon {
    opacity: 0.3;
  }

  p {
    color: #94a3b8;
    font-size: 0.875rem;
    text-align: center;
    margin: 0;
    line-height: 1.5;
  }
`;

export const ResultCard = styled.div<{ classification: 'benign' | 'malignant' }>`
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: white;
  box-shadow: 0 4px 16px rgba(0,0,0,0.06);

  .result-image {
    width: 100%;
    height: 220px;
    object-fit: cover;
    display: block;
    border-bottom: 3px solid ${props => props.classification === 'malignant' ? '#ef4444' : '#10b981'};
  }

  .result-body {
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .result-badge {
    display: flex;
    align-items: center;
    gap: 0.6rem;

    .badge-label {
      font-size: 1.3rem;
      font-weight: 800;
      color: ${props => props.classification === 'malignant' ? '#ef4444' : '#10b981'};
      letter-spacing: -0.5px;
    }

    .badge-icon {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: ${props => props.classification === 'malignant' ? '#fef2f2' : '#f0fdf4'};
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .confidence-bar-wrap {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;

    .confidence-label {
      display: flex;
      justify-content: space-between;
      font-size: 0.78rem;
      color: #64748b;
      font-weight: 500;
    }

    .confidence-bar {
      height: 6px;
      background: #f1f5f9;
      border-radius: 99px;
      overflow: hidden;

      .confidence-fill {
        height: 100%;
        border-radius: 99px;
        background: ${props => props.classification === 'malignant' ? '#ef4444' : '#10b981'};
        transition: width 0.8s ease;
      }
    }
  }

  .result-meta {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: 0.75rem;
    background: #f8fafc;
    border-radius: 10px;
    border: 1px solid #f1f5f9;

    .meta-row {
      display: flex;
      gap: 0.4rem;
      font-size: 0.8rem;
      color: #64748b;

      strong {
        color: #334155;
        font-weight: 600;
      }
    }
  }

  .result-actions {
    display: flex;
    gap: 0.5rem;

    button {
      flex: 1;
      padding: 8px;
      border-radius: 8px;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s;

      &.btn-primary {
        background: #0f766e;
        color: white;
        border: none;

        &:hover { background: #0d6560; }
      }

      &.btn-ghost {
        background: transparent;
        color: #64748b;
        border: 1px solid #e2e8f0;

        &:hover { background: #f8fafc; }
      }
    }
  }
`;