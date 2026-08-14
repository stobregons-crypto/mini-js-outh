import { showToastError, showToastWarning, showToastInfo, showToastexit } from './advices.js';

const formulario = document.getElementById('registerForm');

if (formulario) {
  formulario.addEventListener('submit', function (e) {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target).entries());
    const username = (data.username || '').trim();
    const gmail = (data.email || '').trim();
    const confirmGmail = (data.confirmEmail || '').trim();
    const phoneNumber = (data.phoneNumber || '').trim();
    const password = (data.password || '').trim();

    const datosAEvaluar = [
      'puta', 'mierda', 'pendejo', 'idiota', 'estupido', 'imbecil', 'tonto', 'tarado', 'maldito', 'malparido',
      'hijo de puta', 'cabr�n', 'gilipollas', 'zorra', 'perra', 'maric�n', 'marica', 'puto', 'puta madre', 'puta mierda'
    ];

    if (!username) {
      showToastError('? Debes ingresar tu nombre.');
      return;
    }

    let usuarioLimpio = username.toLowerCase().trim();
    const combinacionesComplejas = [
      { regex: /\|\\\|\/\|/g, reemplazo: 'm' }, { regex: /\|\\\|/g, reemplazo: 'n' },
      { regex: /\|\/\|/g, reemplazo: 'n' }, { regex: /\|-\|/g, reemplazo: 'h' },
      { regex: /\|x\|/g, reemplazo: 'k' }, { regex: /\|\)/g, reemplazo: 'd' },
      { regex: /\|</g, reemplazo: 'k' }, { regex: /\|_\|/g, reemplazo: 'u' },
      { regex: />%/g, reemplazo: 'x' }, { regex: /}\s*\{/g, reemplazo: 'x' },
      { regex: /\/\//g, reemplazo: 'w' }, { regex: /\\\//g, reemplazo: 'v' },
      { regex: /0,/g, reemplazo: 'q' }, { regex: /44/g, reemplazo: 'm' },
      { regex: /12/g, reemplazo: 'r' }
    ];

    combinacionesComplejas.forEach((par) => {
      usuarioLimpio = usuarioLimpio.replace(par.regex, par.reemplazo);
    });

    const caracteresSimples = {
      '4': 'a', '8': 'b', '6': 'c', '0': 'o', '3': 'e',
      '7': 't', '9': 'p', '1': 'i', '2': 'z', '5': 's', '<': 'c'
    };

    usuarioLimpio = usuarioLimpio.split('').map((char) => caracteresSimples[char] || char).join('');
    usuarioLimpio = usuarioLimpio.replace(/[^a-z� ]/g, '').replace(/\s+/g, '');

    const contieneGroseria = datosAEvaluar.some((texto) => usuarioLimpio.includes(texto));
    if (contieneGroseria) {
      showToastError('? Nombre de usuario no apto por normas de la comunidad.');
      return;
    }

    if (phoneNumber.length < 4 || phoneNumber.length > 15) {
      showToastWarning('? El n�mero de tel�fono debe tener entre 4 y 15 d�gitos.');
      return;
    }

    if (password.length < 8) {
      showToastError('? La contrase�a debe tener al menos 8 caracteres.');
      return;
    }

    if (!/[A-Z]/.test(password)) {
      showToastError('? La contrase�a debe contener al menos una letra may�scula.');
      return;
    }

    if (!/[a-z]/.test(password)) {
      showToastError('? La contrase�a debe contener al menos una letra min�scula.');
      return;
    }

    if (!/[0-9]/.test(password)) {
      showToastError('? La contrase�a debe contener al menos un n�mero.');
      return;
    }

    if (gmail !== confirmGmail) {
      showToastError('? Los correos electr�nicos no coinciden.');
      return;
    }

    showToastexit('? Datos validados correctamente. �Bienvenido!');
    formulario.reset();
  });
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const identifier = (data.loginIdentifier || '').trim();
    const password = (data.loginPassword || '').trim();

    if (!identifier || !password) {
      showToastWarning('?? Completa email/telefono y contrase�a para continuar.');
      return;
    }

    showToastInfo(' Inicio de sesi�n listo para continuar.');

    
  });


}
