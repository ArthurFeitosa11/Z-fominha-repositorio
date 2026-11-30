
/* ============================================
   ZÉ FOMINHA DELIVERY
   CONFIGURAÇÃO DO SUPABASE
============================================ */


/* ============================================
   1. DADOS DO PROJETO
============================================ */

// Acesse o painel do Supabase:
// https://supabase.com/dashboard
//
// Entre no seu projeto e acesse:
// Project Settings > API
//
// Copie a Project URL e a chave pública
// (anon ou publishable).

const SUPABASE_URL = "SUA_URL_DO_SUPABASE";

const SUPABASE_ANON_KEY = "SUA_CHAVE_PUBLICA_DO_SUPABASE";


/* ============================================
   2. VERIFICAR A BIBLIOTECA
============================================ */

if (typeof window.supabase === "undefined") {

    console.error(
        "ERRO: Biblioteca do Supabase não encontrada!"
    );

    console.error(
        "Verifique se o CDN do Supabase foi carregado no HTML."
    );

}


/* ============================================
   3. VALIDAR AS CREDENCIAIS
============================================ */

else if (
    !SUPABASE_URL.startsWith("https://") ||
    SUPABASE_ANON_KEY === "SUA_CHAVE_PUBLICA_DO_SUPABASE" ||
    SUPABASE_ANON_KEY.trim() === ""
) {

    console.error(
        "ERRO: Configure a URL e a chave pública do Supabase!"
    );

}


/* ============================================
   4. CRIAR CONEXÃO
============================================ */

else {

    try {

        // Cria o cliente do Supabase.

        window.supabaseClient = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_ANON_KEY
        );

        console.log(
            "Zé Fominha: Supabase conectado com sucesso!"
        );

    }

    catch (erro) {

        console.error(
            "Erro ao conectar com o Supabase:",
            erro
        );

    }

}


/* ============================================
   FIM DA CONFIGURAÇÃO
============================================ */
