import { useForm } from "react-hook-form";
import { MdEmail, MdLock, MdPerson } from 'react-icons/md'
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';

import { Container, Column, Wrapper, Title, TitleLogin, SubtitleLogin, TermsText, LoginText, LoginLink } from './styles';

const Cadastro = () => {

    const { control, handleSubmit } = useForm({
        defaultValues: { nome: '', email: '', senha: '' },
    });

    const onSubmit = () => {};

    return (<>
        <Header />
        <Container>
            <Column>
                <Title>A plataforma para você aprender com experts, dominar as principais tecnologias
                 e entrar mais rápido nas empresas mais desejadas.</Title>
            </Column>
            <Column>
                <Wrapper>
                <TitleLogin>Comece agora grátis</TitleLogin>
                <SubtitleLogin>Crie sua conta e make the change._</SubtitleLogin>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input placeholder="Nome completo" leftIcon={<MdPerson />} name="nome" control={control} />
                    <Input type="email" placeholder="E-mail" leftIcon={<MdEmail />} name="email" control={control} />
                    <Input type="password" placeholder="Password" leftIcon={<MdLock />} name="senha" control={control} />
                    <Button title="Criar minha conta" variant="secondary" type="submit"/>
                </form>
                <TermsText>Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de
                 Privacidade e os Termos de Uso da DIO.</TermsText>
                <LoginText>Já tenho conta. <LoginLink to="/login">Fazer login</LoginLink></LoginText>
                </Wrapper>
            </Column>
        </Container>
    </>)
}

export { Cadastro }
