import './App.css'
import asset1 from './assets/I3757-113205;7255-380433.svg'
import asset2 from './assets/I3757-113205;7255-380434.svg'
import asset3 from './assets/I3757-113205;7255-380435.svg'
import asset4 from './assets/I3757-113205;7255-380436.svg'
import asset5 from './assets/I3757-113205;7255-202300;929-65937;3943-110639.svg'
import asset6 from './assets/I3757-113205;7255-202300;929-65937;3943-110640.svg'
import asset7 from './assets/I3757-113205;7255-202300;929-65937;3943-110641.svg'
import asset8 from './assets/I3757-113205;7255-202300;929-65937;3943-110642.svg'
import asset9 from './assets/I3757-113205;7255-202300;929-65937;3943-110643.svg'
import asset10 from './assets/I3757-113205;7255-202300;929-65937;3943-110644.svg'
import asset11 from './assets/I3757-113205;7255-202300;929-65937;3943-110645.svg'
import asset12 from './assets/I3757-113205;7255-202300;929-65937;3943-110646.svg'
import asset13 from './assets/I3757-113205;7255-202300;929-65937;3943-110647.svg'
import asset14 from './assets/I3757-113205;7234-214968;3757-113059.svg'
import asset15 from './assets/I3757-113205;7234-214968;3757-113060.svg'
import asset16 from './assets/I3757-113205;7234-214968;3757-113061.svg'
import asset17 from './assets/I3718-112396;2672-121660.svg'
import asset18 from './assets/6953-140833.svg'

function App() {
  return (
    <div className="min-h-screen bg-white font-['Roboto'] overflow-x-auto">
      {/* Container principal responsivo */}
      <div className="w-full max-w-[1080px] mx-auto relative bg-white min-h-screen">
        
        {/* Header superior laranja */}
        <div className="w-full h-[72px] bg-[#d66000] relative">
          <img className="w-8 h-8 absolute right-[60px] top-[20px]" src={asset14} alt="Menu" />
          <img className="w-8 h-8 absolute right-[110px] top-[19px] rounded-full" src={asset15} alt="Profile" />
          <img className="w-8 h-8 absolute right-[160px] top-[19px]" src={asset16} alt="Settings" />
        </div>

        {/* Seção principal do conteúdo */}
        <div className="px-4 sm:px-8 md:px-16 py-8">
          
          {/* Seção do ícone de produtos */}
          <div className="flex justify-center mb-8">
            <div className="w-[168px] h-[168px] rounded-lg relative">
              <div className="w-[122px] h-[119px] absolute left-[21px] top-[24px]">
                <img className="w-[44px] h-[114px] absolute left-[1px] top-[3px]" src={asset5} alt="Product icon 1" />
                <img className="w-[32px] h-[4px] absolute left-[5px] top-[30px]" src={asset6} alt="Product icon 2" />
                <img className="w-[32px] h-[4px] absolute left-[6px] top-[58px]" src={asset7} alt="Product icon 3" />
                <img className="w-[32px] h-[4px] absolute left-[5px] top-[86px]" src={asset8} alt="Product icon 4" />
                <img className="w-[25px] h-[23px] absolute left-[60px] top-[29px]" src={asset9} alt="Product icon 5" />
                <img className="w-[23px] h-[41px] absolute left-[86px] top-[10px]" src={asset10} alt="Product icon 6" />
                <img className="w-[56px] h-[34px] absolute left-[56px] top-[47px]" src={asset11} alt="Product icon 7" />
                <img className="w-[40px] h-[16px] absolute left-[65px] top-[60px]" src={asset12} alt="Product icon 8" />
                <img className="w-[43px] h-[53px] absolute left-[77px] top-[53px]" src={asset13} alt="Product icon 9" />
              </div>
            </div>
          </div>

          {/* Título "Cadastro de Loja" */}
          <div className="text-center mb-8">
            <h1 className="text-[#ef6c00] text-4xl sm:text-5xl md:text-[56px] font-medium">
              Cadastro de Loja
            </h1>
          </div>

          {/* Seção do GIF/Imagem circular */}
          <div className="flex justify-center mb-8">
            <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[456px] md:h-[456px] bg-white overflow-hidden relative rounded-full shadow-lg">
              <img 
                className="w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[313px] md:h-[313px] absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 shadow-[inset_10px_0px_10px_0px_rgba(0,0,0,0.25)]" 
                src={asset17} 
                alt="Loading animation" 
              />
              <div className="absolute bottom-[60px] left-1/2 transform -translate-x-1/2 text-black text-3xl sm:text-4xl md:text-[52px] font-light">
                C...
              </div>
            </div>
          </div>

          {/* Título principal IxopPlay */}
          <div className="text-center mb-8">
            <h1 className="text-[#f58634] text-6xl sm:text-8xl md:text-[156px] font-extrabold leading-tight" 
                style={{textShadow: '0px 5px 5px rgba(0,0,0,0.5)'}}>
              IxopPlay
            </h1>
          </div>

          {/* Subtítulo */}
          <div className="text-center mb-8">
            <p className="text-black text-2xl sm:text-3xl md:text-5xl font-medium px-4">
              Rota de fuga para quem quer rota de compra!
            </p>
          </div>

          {/* Logo ilscar */}
          <div className="flex justify-center mb-8">
            <div className="w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[360px] md:h-[360px] overflow-hidden relative">
              <div className="w-[300px] sm:w-[350px] md:w-[356px] h-[80px] sm:h-[90px] md:h-[94px] absolute left-0 top-[110px] sm:top-[130px] md:top-[133px]">
                <img className="w-full h-full" src={asset18} alt="ilscar logo" />
              </div>
            </div>
          </div>

          {/* Versão MVP */}
          <div className="text-center mb-8">
            <p className="text-black text-2xl sm:text-3xl md:text-[42px] font-normal" 
               style={{textShadow: '7px 7px 7px rgba(255,255,255,1.0)'}}>
              MVP 15.09.23
            </p>
          </div>
        </div>

        {/* Footer laranja */}
        <div className="w-full h-[124px] bg-[#d66000] relative mt-auto">
          <img className="w-8 h-[36px] absolute right-[329px] top-[43px] rounded-sm" src={asset1} alt="Footer icon 1" />
          <div className="w-[52px] h-[52px] absolute left-1/2 transform -translate-x-1/2 top-[35px]">
            <img className="w-9 h-9 absolute left-[8px] top-[8px] rounded-full" src={asset2} alt="Footer icon 2" />
            <img className="w-[52px] h-[52px] absolute left-0 top-0 rounded-full" src={asset3} alt="Footer icon 3" />
          </div>
          <img className="w-[38px] h-[42px] absolute left-[291px] top-[39px] origin-top-left rotate-90 rounded-[3px]" src={asset4} alt="Footer icon 4" />
        </div>
      </div>
    </div>
  )
}

export default App
