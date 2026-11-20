# Capítulo 3: El Generador Infinitesimal de Dilación y Equivalencia Espectral

## 3.1 El Operador Infinitesimal de Dilación
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2((0,\infty), dx)$, introducimos el operador diferencial no acotado asociado a la simetría de dilatación sobre el semieje positivo.

### Definición 3.1 (Operador Infinitesimal de Dilación)
Sea $\mathcal{D}(A_0) = C_c^\infty(0,\infty) \subset L^2((0,\infty), dx)$ el subespacio denso de funciones infinitamente diferenciables con soporte compacto. Se define el operador infinitesimal de dilación $A_0: \mathcal{D}(A_0) \to L^2((0,\infty), dx)$ mediante la combinación simétrica formal de posición y momento:
$$A_0 \varphi(x) := -\frac{i}{2} \left( x \frac{d\varphi}{dx}(x) + \frac{d}{dx}(x \varphi(x)) \right) = -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x), \quad \varphi \in \mathcal{D}(A_0).$$

---

## 3.2 Diagonalización de Mellin y Espectro Continuo
Estudiamos las propiedades espectrales de la clausura autoadjunta del operador $A_0$ mediante su representación en el dominio transformado de Mellin.

### Teorema 3.1 (Espectro Puro Continuo y Diagonalización Operatorial)
El operador $A_0$ es esencialmente autoadjunto sobre $\mathcal{D}(A_0)$. La clausura $A = \overline{A_0}$ es unitariamente equivalente al operador de multiplicación $M_\gamma$ en $L^2(\mathbb{R}, d\gamma)$, definido por $(M_\gamma \psi)(\gamma) = \gamma \psi(\gamma)$ con dominio $\mathcal{D}(M_\gamma) = \{ \psi \in L^2(\mathbb{R}, d\gamma) \mid \gamma \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \}$. En consecuencia, el espectro de $A$ es puramente continuo y coincide con la recta real $\sigma(A) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(0,\infty)$ y sea $\mathcal{M}_{1/2}: L^2((0,\infty), dx) \to L^2(\mathbb{R}, d\gamma)$ el isomorfismo unitario de Mellin en la línea crítica introducido en el Teorema 2.3. Evaluando la transformada $\mathcal{M}_{1/2}$ sobre el elemento $A_0 \varphi$:
$$(\mathcal{M}_{1/2} (A_0 \varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Aplicando integración por partes al primer sumando sobre el soporte compacto de $\varphi$:
$$-i \int_0^\infty \frac{d\varphi}{dx}(x) x^{\frac{1}{2} + i \gamma} \, dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \left( -\gamma + \frac{i}{2} \right) \sqrt{2\pi} (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Sustituyendo este resultado en la transformada completa de $A_0 \varphi$, se deduce la cancelación exacta de las partes imaginarias:
$$(\mathcal{M}_{1/2} (A_0 \varphi))(\gamma) = \left( -\gamma + \frac{i}{2} \right) (\mathcal{M}_{1/2} \varphi)(\gamma) - \frac{i}{2} (\mathcal{M}_{1/2} \varphi)(\gamma) = -\gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Por la simetría del espacio $L^2(\mathbb{R}, d\gamma)$ bajo $\gamma \mapsto -\gamma$, se concluye la equivalencia unitaria $\mathcal{M}_{1/2} A_0 \mathcal{M}_{1/2}^{-1} = -M_\gamma$. Dado que el operador de multiplicación por la variable real sobre $L^2(\mathbb{R}, d\gamma)$ es autoadjunto sobre $\mathcal{D}(M_\gamma)$, el operador $A_0$ es esencialmente autoadjunto y su única extensión autoadjunta $A$ satisface $\sigma(A) = \sigma(M_\gamma) = \mathbb{R}$. ◼