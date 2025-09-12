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

    p {
      font-weight: bold;
    }

    p.success {
      color: ${({ theme }) => theme.colors.secondary};
    }

    p.error {
      color: ${({ theme }) => theme.colors.tomato};
    }

    .button-component {
      margin: 0 auto;
      max-width: 100px;
      margin-top: 1rem;
    }
  }

  .user-list {
    width: 100%;
    max-width: 600px;
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 8px;
    padding: 1rem 2rem;
    h2 {
      text-align: center;
      margin-bottom: 1rem;
    }
  }
`;

export const tableCustomStyles = (theme) => ({
  table: {
    style: {
      background: "none",
    },
  },
  headCells: {
    style: {
      fontSize: "1.6rem",
      fontWeight: "bold",
      background: theme.colors.background,
      color: theme.colors.primary,
    },
  },
  head: {
    style: {
      borderTop: `1px solid ${theme.colors.border}`,
      borderRight: `1px solid ${theme.colors.border}`,
      borderLeft: `1px solid ${theme.colors.border}`,
    },
  },
  rows: {
    style: {
      fontSize: "1.4rem",
      background: theme.colors.background,
      color: theme.colors.text,
      borderRight: `1px solid ${theme.colors.border}`,
      borderLeft: `1px solid ${theme.colors.border}`,
      borderBottom: `1px solid ${theme.colors.border}`,
      "&:last-of-type": {
        marginBottom: "8px",
        borderRadius: "0 0 8px 8px",
      },
      "&:hover": {
        backgroundColor: theme.colors.surface,
        cursor: "pointer",
      },
    },
  },
  pagination: {
    style: {
      background: theme.colors.background,
      color: theme.colors.text,
      border: `1px solid ${theme.colors.border}`,
      borderRadius: "8px",
    },
    pageButtonsStyle: {
      color: theme.colors.primary,
      "&:disabled": {
        cursor: "unset",
        color: theme.colors.placeholder,
        fill: theme.colors.placeholder,
      },
      style: {},
    },
  },
});
