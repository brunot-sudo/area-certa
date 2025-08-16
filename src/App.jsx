import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { Download, Shield, Star, LogOut } from 'lucide-react'
import arcanjoMiguel from './assets/arcanjo_miguel.png'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginData, setLoginData] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Credenciais simples (em produção, isso seria feito no backend)
  const validCredentials = {
    username: 'membro',
    password: '123456'
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Simula delay de autenticação
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (loginData.username === validCredentials.username && 
        loginData.password === validCredentials.password) {
      setIsLoggedIn(true)
      setError('')
    } else {
      setError('Usuário ou senha inválidos. Tente novamente.')
    }
    setIsLoading(false)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setLoginData({ username: '', password: '' })
    setError('')
  }

  const handleInputChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    })
  }

  const handleDownload = () => {
    window.open('https://drive.google.com/drive/folders/1UJ3YXV9769GIkUvHegVh5B_3x2jXA9i8?usp=sharing', '_blank')
  }

  if (isLoggedIn) {
    return (
      <div className="divine-container">
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            <Card className="members-area">
              <CardHeader className="text-center pb-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1">
                    <CardTitle className="text-4xl font-bold welcome-text mb-4">
                      Bem-vindo à Área de Membros
                    </CardTitle>
                    <CardDescription className="text-lg text-slate-600">
                      Acesse seus produtos exclusivos protegidos pelo Arcanjo Miguel
                    </CardDescription>
                  </div>
                  <Button 
                    onClick={handleLogout}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="w-6 h-6 text-blue-600" />
                        <h3 className="text-xl font-semibold text-blue-900">Área Protegida</h3>
                      </div>
                      <p className="text-blue-700 mb-4">
                        Esta é uma área exclusiva para membros autenticados. Aqui você encontra acesso aos produtos e materiais especiais.
                      </p>
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <Star className="w-4 h-4" />
                        <span>Acesso garantido e seguro</span>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-xl border border-amber-200">
                      <div className="flex items-center gap-3 mb-4">
                        <Download className="w-6 h-6 text-amber-600" />
                        <h3 className="text-xl font-semibold text-amber-900">Downloads Disponíveis</h3>
                      </div>
                      <p className="text-amber-700 mb-6">
                        Clique no botão abaixo para acessar todos os seus produtos e materiais exclusivos no Google Drive.
                      </p>
                      <Button 
                        onClick={handleDownload}
                        className="golden-button w-full py-3 text-lg font-semibold"
                        size="lg"
                      >
                        <Download className="w-5 h-5 mr-2" />
                        Acessar Produtos
                      </Button>
                    </div>

                    <div className="text-center text-sm text-slate-500 bg-slate-50 p-4 rounded-lg">
                      <p>🔒 Área segura e protegida</p>
                      <p>✨ Conteúdo exclusivo para membros</p>
                      <p>🛡️ Sob a proteção do Arcanjo Miguel</p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="relative">
                      <img 
                        src={arcanjoMiguel} 
                        alt="Arcanjo Miguel" 
                        className="archangel-image floating-animation divine-glow max-w-sm w-full h-auto"
                      />
                      <div className="absolute -top-4 -right-4 bg-amber-400 text-white p-2 rounded-full shadow-lg">
                        <Shield className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="divine-container">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card className="login-card">
            <CardHeader className="text-center pb-8">
              <div className="mb-6">
                <img 
                  src={arcanjoMiguel} 
                  alt="Arcanjo Miguel" 
                  className="archangel-image floating-animation mx-auto w-32 h-auto"
                />
              </div>
              <CardTitle className="text-3xl font-bold welcome-text">
                Área de Membros
              </CardTitle>
              <CardDescription className="text-lg text-slate-600">
                Entre com suas credenciais para acessar o conteúdo exclusivo
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-sm font-medium text-slate-700">
                    Usuário
                  </Label>
                  <Input
                    id="username"
                    name="username"
                    type="text"
                    value={loginData.username}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Digite seu usuário"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                    Senha
                  </Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={loginData.password}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Digite sua senha"
                    required
                  />
                </div>

                {error && (
                  <Alert className="border-red-200 bg-red-50">
                    <AlertDescription className="text-red-700">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                <Button 
                  type="submit" 
                  className="golden-button w-full py-3 text-lg font-semibold"
                  disabled={isLoading}
                  size="lg"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Entrando...
                    </div>
                  ) : (
                    <>
                      <Shield className="w-5 h-5 mr-2" />
                      Entrar na Área de Membros
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-8 text-center text-sm text-slate-500 bg-slate-50 p-4 rounded-lg">
                <p className="mb-2">🔐 <strong>Credenciais de teste:</strong></p>
                <p>Usuário: <code className="bg-white px-2 py-1 rounded">membro</code></p>
                <p>Senha: <code className="bg-white px-2 py-1 rounded">123456</code></p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default App

