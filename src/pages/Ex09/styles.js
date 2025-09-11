import styled from "styled-components";
export const Container = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  justify-content: center;
  align-items: center;
  height: 100%;

  .result {
    background: ${({ theme }) => theme.colors.surface};
    padding: 2rem;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 8px;
    width: 100%;
    max-width: 300px;
    h3 {
      text-align: center;
      margin-bottom: 1rem;
    }

    pre {
      background: ${({ theme }) => theme.colors.background};
      color: ${({ theme }) => theme.colors.primary};
      padding: 1rem;
      border-radius: 8px;
      font-size: 1.4rem;
      overflow: auto;
    }

    .button-component {
      margin: 0 auto;
      max-width: 100px;
      margin-top: 1rem;
    }
  }
`;
