import styled from "styled-components";

export const ExampleStyles = styled.div`
  .explample-page {
    font-family: times new roman, serif;

    h1{
      font-size: 40px;
      margin-bottom: 50px;
    }

    .main-content {
      h2{
        font-size: 30px;
        margin-bottom: 20px;
        color: blue;
      }

      margin-bottom: 40px;
    }

    .features {
      margin-bottom: 40px;

      h2{
        font-size: 30px;
        margin-bottom: 20px;
        color: green;
      }

      ul{
        display: flex;
        flex-direction: row;
        gap: 20px;
        justify-content: center;
        list-style-type: none;
      }
    }
  }
`;
