| Comando | Explicação |

| --- | --- |
| ``git ``status`` | Mostra quais arquivos foram modificados, adicionados ou removidos e ainda não estão no commit. |
| ``git ``add ``.`` | Adiciona todos os arquivos novos ou modificados para serem incluídos no próximo commit. |
| ``git ``commit ``-m ``"mensagem"`` | Cria um commit com os arquivos adicionados e registra a mensagem explicando a alteração. |

| ``git ``log ``--oneline ``--graph ``--decorate`` | Exibe o histórico de commits de forma resumida e visual. |
| ``git ``diff`` | Mostra as diferenças entre os arquivos modificados e o último commit. |
| ``git ``push ``origin ``main`` | Envia os commits locais para o repositório remoto no GitHub (branch ``main``). |
| ``git ``pull ``origin ``main ``--rebase`` | Atualiza seu repositório local com os commits do remoto, aplicando os seus por cima. Útil quando aparece erro de push. |

| ``git ``restore ``nome_do_arquivo`` | Restaura um arquivo apagado ou modificado para a versão do último commit. |
| ``git ``restore ``.`` | Restaura todos os arquivos da pasta para a versão do último commit. |
| ``git ``remote ``-v`` | Lista os repositórios remotos configurados (fetch/push). |
| ``git ``remote ``set-url ``origin `` | Troca o endereço do repositório remoto para o seu GitHub. |