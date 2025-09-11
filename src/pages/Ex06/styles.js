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
    h3 {
      text-align: center;
      margin-bottom: 1rem;
    }

    background: ${({ theme }) => theme.colors.surface};
    padding: 2rem;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 8px;
  }
`;
