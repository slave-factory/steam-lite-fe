import React, { useState } from 'react';
import styled from 'styled-components';

const FindPwContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 153px 220px 0;
  min-height: 100vh;
  background-color: var(--Background-Main, #0e141b);
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1400px) {
    padding: 100px 150px 0;
  }

  @media (max-width: 1200px) {
    padding: 80px 100px 0;
  }

  @media (max-width: 991px) {
    padding: 60px 40px 0;
    align-items: center;
  }

  @media (max-width: 768px) {
    padding: 40px 20px 0;
  }

  @media (max-width: 480px) {
    padding: 30px 15px 0;
  }
`;

const Title = styled.h1`
  color: var(--Text-Main, #f3f3f3);
  font-family: Barlow, -apple-system, Roboto, Helvetica, sans-serif;
  font-size: 50px;
  font-weight: 700;
  line-height: normal;
  margin: 0 0 56px 0;

  @media (max-width: 1200px) {
    font-size: 40px;
    margin-bottom: 45px;
  }

  @media (max-width: 991px) {
    font-size: 36px;
    text-align: center;
    margin-bottom: 40px;
  }

  @media (max-width: 768px) {
    font-size: 32px;
    margin-bottom: 35px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
    margin-bottom: 30px;
  }
`;

const FormSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1527px;
  gap: 51px;

  @media (max-width: 991px) {
    gap: 40px;
  }

  @media (max-width: 768px) {
    gap: 35px;
  }

  @media (max-width: 480px) {
    gap: 30px;
  }
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 15px;
  }
`;

const Label = styled.label`
  color: var(--Text-Main, #f3f3f3);
  font-family: Roboto, -apple-system, Roboto, Helvetica, sans-serif;
  font-size: 20px;
  font-weight: 400;
  line-height: normal;

  @media (max-width: 991px) {
    font-size: 18px;
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }

  @media (max-width: 480px) {
    font-size: 15px;
  }
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const StyledInput = styled.input`
  width: 50%;
  height: 44px;
  padding: 14px 19px;
  border-radius: var(--border-radius, 3px);
  border: none;
  background: rgba(33, 43, 69, 0.2);
  color: var(--Text-Main, #f3f3f3);
  font-family: Roboto, -apple-system, Roboto, Helvetica, sans-serif;
  font-size: 14px;
  font-weight: 400;
  box-sizing: border-box;
  outline: none;
  transition: all 0.2s ease;

  &::placeholder {
    color: var(--Color-Secondary, #4b619b);
  }

  &:focus {
    background: rgba(33, 43, 69, 0.4);
    box-shadow: 0 0 0 1px var(--Color-Secondary, #4b619b);
  }

  @media (max-width: 768px) {
    height: 40px;
    padding: 12px 16px;
    font-size: 13px;
  }

  @media (max-width: 480px) {
    height: 38px;
    padding: 11px 15px;
    font-size: 12px;
  }
`;

const ResetButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 180px;
  min-width: 180px;
  height: 56px;
  padding: 16px 20px;
  background: var(--Background-Hover, #313843);
  border: none;
  border-radius: var(--border-radius, 3px);
  color: var(--Text-Main, #f3f3f3);
  font-family: Barlow, -apple-system, Roboto, Helvetica, sans-serif;
  font-size: 20px;
  font-weight: 700;
  line-height: normal;
  cursor: pointer;
  margin-top: 86px;
  margin-left: auto;
  align-self: flex-end;
  transition: all 0.2s ease;

  &:hover {
    background: var(--Color-Secondary, #4b619b);
  }

  &:active {
    transform: translateY(1px);
  }

  &:disabled {
    background: rgba(49, 56, 67, 0.5);
    cursor: not-allowed;
    color: rgba(243, 243, 243, 0.5);
  }

  @media (max-width: 991px) {
    margin-left: auto;
    align-self: flex-end;
    margin-top: 60px;
  }

  @media (max-width: 768px) {
    width: 160px;
    min-width: 160px;
    height: 50px;
    font-size: 18px;
    margin-top: 50px;
  }

  @media (max-width: 480px) {
    width: 140px;
    min-width: 140px;
    height: 45px;
    font-size: 16px;
    margin-top: 40px;
  }
`;

const FindPw: React.FC = () => {
  const [steamId, setSteamId] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle password reset logic here
    console.log('Password reset requested for:', { steamId, email });
  };

  const isFormValid = steamId.trim() !== '' && email.trim() !== '';

  return (
    <FindPwContainer>
      <Title>비밀번호 찾기</Title>
      <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '1233px' }}>
        <FormSection>
          <InputGroup>
            <Label htmlFor="steamId">Steam 아이디를 입력하세요.</Label>
            <InputWrapper>
              <StyledInput
                id="steamId"
                type="text"
                placeholder="ID"
                value={steamId}
                onChange={(e) => setSteamId(e.target.value)}
                required
              />
            </InputWrapper>
          </InputGroup>

          <InputGroup>
            <Label htmlFor="email">계정 이메일을 입력하세요.</Label>
            <InputWrapper>
              <StyledInput
                id="email"
                type="email"
                placeholder="Password"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </InputWrapper>
          </InputGroup>

          <ResetButton type="submit" disabled={!isFormValid}>
            비밀번호 재설정
          </ResetButton>
        </FormSection>
      </form>
    </FindPwContainer>
  );
};

export default FindPw;
