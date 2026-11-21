# Capítulo 3: El Generador Infinitesimal de Dilaciones y su Diagonalización Espectral

## 3.1 El Operador de Dilación Minimal en el Espacio de Hilbert
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, derivado de la métrica y medida de Haar en los Capítulos 1 y 2, consideramos el grupo de Lie uniparamétrico de dilaciones en $J$. Definimos el operador diferencial simétrico minimal $A_0: \mathcal{D}(A_0) \subset \mathcal{H}_0 \to \mathcal{H}_0$ con dominio denso $\mathcal{D}(A_0) = C_c^\infty(J)$ mediante la asignación formal:
$$A_0 \varphi(x) := -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x), \quad \varphi \in C_c^\infty(J).$$

---

## 3.2 Diagonalización Espectral del Generador de Dilaciones
Sea $M_\gamma$ el operador de multiplicación por la variable real $\gamma$ actuando en $L^2(\mathbb{R}, d\gamma)$, definido sobre el dominio denso $\mathcal{D}(M_\gamma) = \{ \psi \in L^2(\mathbb{R}, d\gamma) \mid \gamma \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \}$ por $(M_\gamma \psi)(\gamma) = \gamma \psi(\gamma)$.

### Teorema 3.1 (Autoadjunticidad y Factorización Espectral)
El operador $A_0$ admite una única extensión autoadjunta $A = \overline{A_0}$ con dominio $\mathcal{D}(A) = \mathcal{M}_{1/2}^* \mathcal{D}(M_\gamma) \subset \mathcal{H}_0$. Además, la transformada de Mellin $\mathcal{M}_{1/2}$ diagonaliza exactamente a $A$, cumpliendo la identidad de operadores:
$$\mathcal{M}_{1/2} A \mathcal{M}_{1/2}^* = M_\gamma.$$
En consecuencia, el espectro del operador $A$ es puramente continuo y viene dado por $\sigma(A) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la definición de la transformada de Mellin ponderada $\mathcal{M}_{1/2} = \mathcal{F} \circ W$ establecida en el Teorema 2.3:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes el primer término de la integral, observamos que los términos de frontera se anulan debido al soporte compacto de $\varphi$ en $J$:
$$\int_0^\infty \left( -i x \varphi'(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx = -i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx$$
$$= \left( \frac{i}{2} - \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sustituyendo este resultado en la expresión original para $(\mathcal{M}_{1/2} A_0 \varphi)(\gamma)$:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \left( \frac{i}{2} - \gamma - \frac{i}{2} \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma) = (M_\gamma \mathcal{M}_{1/2} \varphi)(\gamma).$$

Por consiguiente, $A_0 = \mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ sobre $C_c^\infty(J)$. Como $M_\gamma$ es un operador de multiplicación por una función real continua, es autocerrado y autoadjunto en su dominio maximal $\mathcal{D}(M_\gamma)$. Dado que $\mathcal{M}_{1/2}$ es un isomorfismo unitario, la clausura $A = \overline{A_0}$ coincide con el operador autoadjunto $\mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ en el dominio $\mathcal{D}(A) = \mathcal{M}_{1/2}^* \mathcal{D}(M_\gamma)$. El espectro de $M_\gamma$, y por ende el de $A$, equivale a la imagen esencial del multiplicador, resultando en $\sigma(A) = \mathbb{R}$. ◼