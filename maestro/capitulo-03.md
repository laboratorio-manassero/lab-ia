# Capítulo 3: Operadores de Multiplicación Espectral y Diagonalización en la Línea Crítica

## 3.1 El Operador de Multiplicación Espectral
Sea $\mathcal{H}_{\gamma} = L^2(\mathbb{R}, d\gamma)$ el espacio de Hilbert de funciones de cuadrado integrable con respecto a la medida de Lebesgue sobre el eje espectral real $\mathbb{R}$.

### Definición 3.1 (Operador de Multiplicación Maximal)
Dada una función medible $A: \mathbb{R} \to \mathbb{C}$, se define el operador de multiplicación $M_A: \mathcal{D}(M_A) \subset \mathcal{H}_{\gamma} \to \mathcal{H}_{\gamma}$ mediante la asignación $(M_A f)(\gamma) = A(\gamma) f(\gamma)$, cuyo dominio denso maximal está determinado por:
$$\mathcal{D}(M_A) = \left\{ f \in \mathcal{H}_{\gamma} \;\middle|\; A f \in \mathcal{H}_{\gamma} \right\}.$$

---

## 3.2 Diagonalización Espectral del Generador de Dilataciones
Consideremos en el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$ el generador infinitesimal de dilataciones $D_0 = -i \left( x \frac{d}{dx} + \frac{1}{2} I \right)$ provisto del dominio denso $\mathcal{D}(D_0) = C_c^\infty(J)$.

### Teorema 3.1 (Diagonalización Unitaria vía Mellin)
El operador de dilataciones $D_0$ es unitariamente equivalente mediante la transformada de Mellin $\mathcal{M}_{1/2}$ al operador de multiplicación maximal $M_\gamma$ definido por $(M_\gamma \hat{f})(\gamma) = \gamma \hat{f}(\gamma)$ sobre $\mathcal{H}_{\gamma}$, es decir:
$$\mathcal{M}_{1/2} D_0 \mathcal{M}_{1/2}^{-1} = M_\gamma \quad \text{en } \mathcal{D}(M_\gamma).$$
En consecuencia, la clausura $D = \overline{D_0}$ es autoadjunta en $\mathcal{H}_0$ con espectro puramente continuo $\sigma(D) = \mathbb{R}$.

#### Demostración
Sea $f \in C_c^\infty(J)$. Aplicando la transformada de Mellin en la línea crítica $\operatorname{Re}(s) = 1/2$:
$$(\mathcal{M}_{1/2} D_0 f)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x f'(x) - \frac{i}{2} f(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando el término $-i x f'(x)$ por partes en $J$, los términos de frontera se anulan idénticamente por tener $f$ soporte compacto en $(0, \infty)$:
$$\int_0^\infty f'(x) x^{\frac{1}{2} + i \gamma} \, dx = - \left( \frac{1}{2} + i \gamma \right) \int_0^\infty f(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Multiplicando la identidad anterior por la constante $-i$:
$$-i \int_0^\infty f'(x) x^{\frac{1}{2} + i \gamma} \, dx = \left( \gamma - \frac{i}{2} \right) \int_0^\infty f(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sustituyendo este resultado en la expresión de $(\mathcal{M}_{1/2} D_0 f)(\gamma)$, el término $-\frac{i}{2}$ se cancela exactamente con el segundo sumando:
$$(\mathcal{M}_{1/2} D_0 f)(\gamma) = \left( \gamma - \frac{i}{2} \right) (\mathcal{M}_{1/2} f)(\gamma) + \frac{i}{2} (\mathcal{M}_{1/2} f)(\gamma) = \gamma (\mathcal{M}_{1/2} f)(\gamma) = (M_\gamma \mathcal{M}_{1/2} f)(\gamma).$$
Dado que $C_c^\infty(J)$ es un núcleo esencial para $D_0$ y $\mathcal{M}_{1/2}$ es un isomorfismo unitario por el Teorema 2.3, la equivalencia unitaria se extiende a la clausura $D = \overline{D_0}$. Puesto que $M_\gamma$ es autoadjunto con espectro puramente continuo $\mathbb{R}$, se deduce la misma propiedad para $D$. ◼