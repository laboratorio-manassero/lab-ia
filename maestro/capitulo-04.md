# Capítulo 4: Espacios Sobolev-Mellin y Continuidad del Generador de Dilaciones

## 4.1 El Espacio Hilbertiano Sobolev-Mellin $\mathcal{H}^1_A(J)$
A partir del operador autoadjunto de dilación $A$ en $L^2(J, dx)$ con $J = (0,\infty)$, introducido en el Capítulo 3, formalizamos la estructura de espacio de Hilbert asociada a la norma de la gráfica de $A$.

### Definición 4.1 (Espacio Sobolev-Mellin $\mathcal{H}^1_A(J)$)
Definimos el espacio Sobolev-Mellin $\mathcal{H}^1_A(J)$ como el dominio $\mathcal{D}(A) \subset L^2(J, dx)$ equipado con el producto interno sesquilineal
$$\langle \varphi, \psi \rangle_{A} := \langle \varphi, \psi \rangle_{L^2(J)} + \langle A\varphi, A\psi \rangle_{L^2(J)}, \quad \forall \varphi, \psi \in \mathcal{D}(A),$$
y la norma inducida $\|\varphi\|_A = \sqrt{\langle \varphi, \varphi \rangle_A}$.

---

## 4.2 Isomorfismo Isométrico Dual sobre la Recta Crítica
Establecemos la caracterización dual de $\mathcal{H}^1_A(J)$ bajo la imagen del isomorfismo de Mellin $\mathcal{M}_{1/2}$.

### Teorema 4.1 (Isomorfismo de Sobolev-Mellin)
La transformación de Mellin $\mathcal{M}_{1/2}$ induce un isomorfismo isométrico de espacios de Hilbert entre el espacio Sobolev-Mellin $\mathcal{H}^1_A(J)$ y el espacio $L^2(\mathbb{R}, w(\gamma)d\gamma)$ ponderado por la función peso autoadjunta $w(\gamma) = 1 + \gamma^2$.

#### Demostración
Sea $\varphi \in \mathcal{D}(A)$. Por el Teorema 3.1, la imagen de $A\varphi$ bajo la transformada de Mellin ponderada $\mathcal{M}_{1/2}$ satisface idénticamente $(\mathcal{M}_{1/2} A \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma)$ en $L^2(\mathbb{R}, d\gamma)$. 

Dado que $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ es una isometría unitaria de Plancherel-Mellin, evaluamos la norma del producto interno de la gráfica sobre un elemento $\varphi \in \mathcal{D}(A)$:
$$\|\varphi\|_A^2 = \|\varphi\|_{L^2(J)}^2 + \|A\varphi\|_{L^2(J)}^2 = \|\mathcal{M}_{1/2}\varphi\|_{L^2(\mathbb{R})}^2 + \|\mathcal{M}_{1/2}(A\varphi)\|_{L^2(\mathbb{R})}^2.$$
Sustituyendo la representación espectral $\mathcal{M}_{1/2}(A\varphi)(\gamma) = \gamma (\mathcal{M}_{1/2}\varphi)(\gamma)$ en el segundo sumando de la igualdad anterior, obtenemos:
$$\|\varphi\|_A^2 = \int_{-\infty}^\infty |(\mathcal{M}_{1/2}\varphi)(\gamma)|^2 \, d\gamma + \int_{-\infty}^\infty \gamma^2 |(\mathcal{M}_{1/2}\varphi)(\gamma)|^2 \, d\gamma = \int_{-\infty}^\infty (1 + \gamma^2) |(\mathcal{M}_{1/2}\varphi)(\gamma)|^2 \, d\gamma.$$
Por consiguiente, para $h(\gamma) = (\mathcal{M}_{1/2}\varphi)(\gamma)$, se verifica la identidad $\| \varphi \|_A^2 = \| h \|_{L^2(\mathbb{R}, (1+\gamma^2)d\gamma)}^2$. Dado que $C_c^\infty(J)$ es denso en $\mathcal{H}^1_A(J)$ y su imagen por $\mathcal{M}_{1/2}$ es densa en el espacio hilbertiano ponderado $L^2(\mathbb{R}, (1+\gamma^2)d\gamma)$, la restricción de $\mathcal{M}_{1/2}$ a $\mathcal{H}^1_A(J)$ se extiende de manera única a un isomorfismo isométrico de espacios de Hilbert. ◼