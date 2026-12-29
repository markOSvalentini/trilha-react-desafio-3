import styled from 'styled-components';
import { TitleLogin as BaseTitle } from '../login/styles';
import { Link } from 'react-router-dom';

export { Container, Column, Wrapper, Title, SubtitleLogin } from '../login/styles';

export const TitleLogin = styled(BaseTitle)`
    white-space: nowrap;
`

export const TermsText = styled.p`
    font-family: 'Open Sans';
    font-size: 14px;
    line-height: 19px;
    margin-top: 20px;
`

export const LoginText = styled.p`
    font-family: 'Open Sans';
    font-weight: 700;
    font-size: 12px;
    line-height: 19px;
    margin-top: 10px;
`

export const LoginLink = styled(Link)`
    color: #23DD7A;
    text-decoration: none;
`
