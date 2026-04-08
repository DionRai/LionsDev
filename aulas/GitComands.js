/* comandos git
git init - inicializa um repositório git
git add - adiciona arquivos para serem monitorados ( git add arquivo.js ou git add . para adicionar todos os arquivos)
git commit - salva as alterações no repositório (git commit -m "escrever mensagem")
git push - envia as alterações para o repositório remoto

ex: 
echo "# LionsDev2026" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/DionRai/LionsDev2026.git
git push -u origin main

----------------------------------------------------------------------------------------------------------------------
Adicionando  novo repositório;

novo diretorio:(https://github.com/DionRai/LionsDev2026.git)

git remote add origin https://github.com/DionRai/LionsDev2026.git
git branch -M main
git push -u origin main

------------------------------------------------------------------------------------------------------------------------

git status - mostra o status dos arquivos (modificados, não monitorados, etc.)
git log - mostra o histórico de commits
git branch - mostra as branches existentes
git checkout - muda para outra branch
git merge - mescla uma branch com outra
git pull - puxa as alterações do repositório remoto


git clone - clona um repositório remoto para o local
git remote - mostra os repositórios remotos configurados
git fetch - busca as alterações do repositório remoto sem mesclar
git stash - guarda temporariamente as alterações não commitadas
git reset - desfaz commits ou alterações
git revert - desfaz um commit criando um novo commit
git tag - marca um ponto específico na história do projeto
git diff - mostra as diferenças entre arquivos ou commits
git log --oneline - mostra o histórico de commits em uma linha
git log --graph - mostra o histórico de commits em um formato gráfico
git log --author="nome" - mostra os commits feitos por um autor específico
git log --since="data" - mostra os commits feitos desde uma data específica
git log --until="data" - mostra os commits feitos até uma data específica
git log --grep="palavra-chave" - mostra os commits que contêm uma palavra-chave
git log --stat - mostra as estatísticas de cada commit
git log --patch - mostra as mudanças feitas em cada commit
git log --name-only - mostra os arquivos modificados em cada commit
git log --name-status - mostra os arquivos modificados e o status de cada um (adicionado, modificado, excluído)
git log --pretty=format:"%h - %an, %ar : %s" - mostra o histórico de commits em um formato personalizado
git log --pretty=format:"%h - %an, %ar : %s" --graph - mostra o histórico de commits em um formato personalizado e gráfico
git log --pretty=format:"%h - %an, %ar : %s" --graph --all - mostra o histórico de commits em um formato personalizado, gráfico e de todas as branches
git log --pretty=format:"%h - %an, %ar : %s" --graph --all --since="data" - mostra o histórico de commits em um formato personalizado, gráfico, de todas as branches e desde uma data específica
git log --pretty=format:"%h - %an, %ar : %s" --graph --all --until="data" - mostra o histórico de commits em um formato personalizado, gráfico, de todas as branches e até uma data específica
git log --pretty=format:"%h - %an, %ar : %s" --graph --all --grep="palavra-chave" - mostra o histórico de commits em um formato personalizado, gráfico, de todas as branches e que contêm uma palavra-chave
git log --pretty=format:"%h - %an, %ar : %s" --graph --all --author="nome" - mostra o histórico de commits em um formato personalizado, gráfico, de todas as branches e feitos por um autor específico
git log --pretty=format:"%h - %an, %ar : %s" --graph --all --since="data" --until="data" - mostra o histórico de commits em um formato personalizado, gráfico, de todas as branches e feitos entre duas datas específicas
git log --pretty=format:"%h - %an, %ar : %s" --graph --all --since="data" --until="data" --grep="palavra-chave" - mostra o histórico de commits em um formato personalizado, gráfico, de todas as branches, feitos entre duas datas específicas e que contêm uma palavra-chave
git log --pretty=format:"%h - %an, %ar : %s" --graph --all --since="data" --until="data" --author="nome" - mostra o histórico de commits em um formato personalizado, gráfico, de todas as branches, feitos entre duas datas específicas e por um autor específico
git log --pretty=format:"%h - %an, %ar : %s" --graph --all --since="data" --until="data" --author="nome" --grep="palavra-chave" - mostra o histórico de commits em um formato personalizado, gráfico, de todas as branches, feitos entre duas datas específicas, por um autor específico e que contêm uma palavra-chave
*/
