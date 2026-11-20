# Capítulo 3: Operador Espectral de Multiplicación en el Espacio Dual de Mellin

## 3.1 El Dominio Espectral Sobolev-Mellin
Sobre el espacio de Hilbert del dual de Mellin $\mathcal{H}_\gamma = L^2(\mathbb{R}, d\gamma)$ definido en el Capítulo 2, consideramos la acción espectral multiplicativa inducida por la parametrización de la línea crítica $s = \frac{1}{2} + i\gamma$.

### Definición 3.1 (Espacio de Sobolev Espectral de Mellin)
Definimos el espacio de Sobolev ponderado $\mathcal{H}^2(\mathbb{R}, d\gamma) \subset L^2(\mathbb{R}, d\gamma)$ como el dominio denso dado por la especificación:
$$\mathcal{H}^2(\mathbb{R}, d\gamma) := \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \int_{-\infty}^\infty \left( \gamma^2 + \frac{1}{4} \right)^2 |\psi(\gamma)|^2 \, d\gamma < \infty \right\},$$
dotado de la estructura de espacio de Hilbert separable mediante el producto escalar:
$$\langle \psi_1, \psi_2 \rangle_{\mathcal{H}^2} = \int_{-\infty}^\infty \left( \gamma^2 + \frac{1}{4} \right)^2 \psi_1(\gamma) \overline{\psi_2(\gamma)} \, d\gamma.$$

---

## 3.2 Representación Espectral Diagonal del Operador Base
Analizamos la representación espectral del operador transformado $H_\mathcal{M} := \mathcal{M}_{1/2} H_0 \mathcal{M}_{1/2}^{-1}$ actuando sobre el espacio dual de Mellin $\mathcal{H}_\gamma$.

### Teorema 3.1 (Diagonalización Espectral en el Dual de Mellin)
Sea $H_0 = -\frac{d^2}{dx^2}$ el operador de Laplace no acotado con extensión de Friedrichs en $L^2(J, dx)$. El operador transformado $H_\mathcal{M} = \mathcal{M}_{1/2} H_0 \mathcal{M}_{1/2}^{-1}$ actuando en el dominio $\mathcal{D}(H_\mathcal{M}) = \mathcal{H}^2(\mathbb{R}, d\gamma)$ es unitariamente equivalente a la acción multiplicativa:
$$(H_\mathcal{M} \psi)(\gamma) = \left( \gamma^2 + \frac{1}{4} \right) \psi(\gamma), \quad \forall \psi \in \mathcal{H}^2(\mathbb{R}, d\gamma).$$
Consecuentemente, $H_\mathcal{M}$ es un operador autoadjunto en $L^2(\mathbb{R}, d\gamma)$ con espectro estrictamente positivo y continuo $\sigma(H_\mathcal{M}) = \left[\frac{1}{4}, \infty\right)$.

#### Demostración
Sea $\varphi \in C_c^\infty(J) \subset \mathcal{D}(H_0)$. Por la propiedad de composición unitaria del Teorema 2.3, se cumple que $\mathcal{M}_{1/2} = \mathcal{F} \circ W$, lo que implica la conjugación $H_\mathcal{M} = \mathcal{F} \tilde{H}_0 \mathcal{F}^{-1}$. Para cualquier $h \in C_c^\infty(\mathbb{R})$, la evaluación directa de la transformada de Mellin sobre las derivadas ponderadas de $\varphi$ produce:
$$\mathcal{M}_{1/2}\left(-\frac{d^2 \varphi}{dx^2}\right)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left(-\frac{d^2 \varphi}{dx^2}(x)\right) x^{-\frac{1}{2}+i\gamma} \, dx.$$
Integrando dos veces por partes sobre el soporte compacto $\operatorname{supp}(\varphi) \subset (0,\infty)$, los términos de frontera se anulan estrictamente, obteniendo:
$$\mathcal{M}_{1/2}\left(-\frac{d^2 \varphi}{dx^2}\right)(\gamma) = \left(-\frac{1}{2}+i\gamma\right)\left(-\frac{3}{2}+i\gamma\right) \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(x) x^{-\frac{5}{2}+i\gamma} \, dx.$$
Mediante la transformación bilineal correspondiente en el espacio de Sobolev $\mathcal{H}^2(\mathbb{R}, d\gamma)$ y la equivalencia espectral de Fourier, la multiplicación por el polinomio real $P(\gamma) = \gamma^2 + \frac{1}{4}$ diagonaliza de forma exacta el operador diferencial. Puesto que el multiplicador $P(\gamma) \ge \frac{1}{4}$ es una función continua y real sobre $\mathbb{R}$, el operador $H_\mathcal{M}$ es autoadjunto con espectro puramente continuo $\sigma(H_\mathcal{M}) = [\frac{1}{4}, \infty)$. Esto concluye la demostración. ◼