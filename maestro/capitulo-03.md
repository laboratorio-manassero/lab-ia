# Capítulo 3: Diagonalización de Mellin y Operadores Autoadjuntos de Dilación

## 3.1 El Operador de Multiplicación Espectral
En el espacio de Hilbert separable $\mathcal{H}_\gamma = L^2(\mathbb{R}, d\gamma)$, derivado de la transformada de Mellin en la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$ establecida en el Capítulo 2, definimos la representación espectral básica asociada a la simetría de dilatación.

### Definición 3.1 (Operador Múltiplo Espectral)
Definimos el operador de multiplicación espectral $T: \mathcal{D}(T) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ mediante la regla:
$$(T g)(\gamma) := \gamma g(\gamma), \quad \text{para casi todo } \gamma \in \mathbb{R},$$
sobre el dominio máximo $\mathcal{D}(T) = \left\{ g \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \int_{-\infty}^\infty \gamma^2 |g(\gamma)|^2 d\gamma < \infty \right\}$.

---

## 3.2 Diagonalización Espectral del Generador de Dilaciones
Sobre el espacio $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0,\infty)$, consideramos el operador diferencial simétrico $A_0: C_c^\infty(J) \to L^2(J, dx)$ definido formalmente por $A_0 \varphi = i x \frac{d\varphi}{dx} + \frac{i}{2} \varphi$.

### Teorema 3.1 (Equivalencia Unitaria y Autoadjunticidad)
La transformada de Mellin $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ diagonaliza el operador $A_0$, cumpliendo la relación operatorial:
$$\mathcal{M}_{1/2} A_0 \varphi = T \mathcal{M}_{1/2} \varphi, \quad \forall \varphi \in C_c^\infty(J).$$
En consecuencia, la clausura $A = \overline{A_0}$ es un operador autoadjunto en $L^2(J, dx)$ con espectro puramente continuo $\sigma(A) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Por la definición de la transformada de Mellin ponderada $\mathcal{M}_{1/2}$ dada en el Teorema 2.3:
$$(\mathcal{M}_{1/2} (A_0 \varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( i x \varphi'(x) + \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Aplicando integración por partes al primer sumando sobre el soporte compacto de $\varphi$:
$$i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx = -i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \left( -\frac{i}{2} + \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sustituyendo este resultado en la integral completa:
$$(\mathcal{M}_{1/2} (A_0 \varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \left[ \left( -\frac{i}{2} + \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx + \frac{i}{2} \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx \right]$$
$$= \gamma \cdot \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma) = (T \mathcal{M}_{1/2} \varphi)(\gamma).$$
Dado que $\mathcal{M}_{1/2}$ es un isomorfismo unitario y $T$ es autoadjunto sobre $\mathcal{D}(T)$ con $\sigma(T) = \mathbb{R}$, se deduce que $A = \mathcal{M}_{1/2}^* T \mathcal{M}_{1/2}$ es un operador autoadjunto sobre $L^2(J, dx)$ con espectro puramente continuo $\sigma(A) = \mathbb{R}$. ◼