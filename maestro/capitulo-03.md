# Capítulo 3: El Generador Infinitesimal de Dilaciones y su Diagonalización Espectral

## 3.1 El Operador Simétrico de Dilación
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, introducimos el generador infinitesimal del grupo de dilaciones escaladas en la recta real positiva.

### Definición 3.1 (Operador Minimal de Dilación)
Definimos el operador diferencial de primer orden $A_0: \mathcal{D}(A_0) \subset L^2(J, dx) \to L^2(J, dx)$ con dominio denso $\mathcal{D}(A_0) = C_c^\infty(J)$ mediante la expresión:
$$(A_0 \varphi)(x) := i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad x \in J.$$

---

## 3.2 Diagonalización Espectral en la Línea Crítica
Analizamos la representación espectral de la clausura autoadjunta $A = \overline{A_0}$ bajo la acción de la transformada unitaria de Mellin $\mathcal{M}_{1/2}$.

### Teorema 3.1 (Equivalencia Unitaria y Autoadjunticidad de $A$)
El operador $A_0$ es esencialmente autoadjunto en $L^2(J, dx)$. Su única extensión autoadjunta $A = \overline{A_0}$ satisface la relación de diagonalización:
$$\mathcal{M}_{1/2} A \mathcal{M}_{1/2}^* = M_\gamma,$$
donde $M_\gamma$ representa el operador autoadjunto de multiplicación por la variable real $\gamma$ en $L^2(\mathbb{R}, d\gamma)$ con dominio:
$$\mathcal{D}(M_\gamma) = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \gamma \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}.$$
En consecuencia, el espectro del operador $A$ es puramente continuo y viene dado por $\sigma(A) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la transformada de Mellin $\mathcal{M}_{1/2}$ a la función $A_0 \varphi$:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( i x \varphi'(x) + \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes el primer término respecto a $x$, dado que el soporte de $\varphi$ es compacto en $(0, \infty)$:
$$i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx = -i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \left( -\frac{i}{2} + \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sustituyendo este resultado en la transformada completa:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \left( -\frac{i}{2} + \gamma + \frac{i}{2} \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Por tanto, $\mathcal{M}_{1/2} A_0 \varphi = M_\gamma \mathcal{M}_{1/2} \varphi$ en el subespacio denso $C_c^\infty(J)$. Dado que $\mathcal{M}_{1/2}$ es unitario y $M_\gamma$ es autoadjunto, se deduce que $A_0$ es esencialmente autoadjunto con clausura $A = \mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ y espectro continuo $\sigma(A) = \mathbb{R}$. ◼