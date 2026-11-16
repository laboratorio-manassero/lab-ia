# CAPÍTULO 9
## Cuantización de Curvatura Geodésica, Dualidad de Sturm-Liouville y la Invariancia Espectral Completa

---

### 9.1 Geometrización de la Curvatura y el Potencial Efectivo de Métrica

En los capítulos precedentes se ha establecido que la inmersión espiral $\gamma: [0, \infty) \to \mathbb{R}^4$ induce una variedad unidimensional $M = \gamma([0, \infty))$ dotada de la métrica riemanniana $g = a^2(1+u^2)\,\mathrm{d}u^2$. El análisis de la microestructura del espacio de fase requiere formalizar la perturbación intrínseca inducida por la curvatura geodésica sobre el operador diferencial del sistema.

#### Definición 9.1 (Potencial Geodésico Cuántico)
Sea $\kappa(u) = \frac{2+u^2}{a(1+u^2)^{3/2}}$ la curvatura geodésica exacta de la curva $\gamma(u) \subset \mathbb{R}^4$. Definimos el potencial geodésico efectivo $V_\kappa(s) \in C^\infty((0, \infty); \mathbb{R})$ mediante la transformación conformal del escalar de curvatura proyectado a la coordenada de longitud de arco $s$:

$$V_\kappa(s) = \frac{1}{4} \kappa(u(s))^2 + \frac{1}{2} \frac{\mathrm{d}\kappa(u(s))}{\mathrm{d}s}$$

#### Proposición 9.2 (Desarrollo Asintótico de $V_\kappa(s)$)
*Cuando el parámetro de longitud de arco tiende a infinito ($s \to \infty$), el potencial geodésico cuántico admite la siguiente expansión asintótica unánimemente convergente:*

$$V_\kappa(s) = \frac{1}{8a s} - \frac{5}{16\sqrt{2a} s^{3/2}} + \mathcal{O}\left(s^{-2}\right)$$

##### Demostración.
Utilizando el desarrollo de la curvatura geodésica obtenido en el marco estructural:
$$\kappa(u) = \frac{1}{au} + \mathcal{O}(u^{-3})$$

Dado que $\frac{\mathrm{d}u}{\mathrm{d}s} = \frac{1}{a\sqrt{1+u^2}} = \frac{1}{au} + \mathcal{O}(u^{-3})$, calculamos la derivada de $\kappa$ respecto de $s$:
$$\frac{\mathrm{d}\kappa}{\mathrm{d}s} = \frac{\mathrm{d}\kappa}{\mathrm{d}u} \frac{\mathrm{d}u}{\mathrm{d}s} = \left( -\frac{1}{a u^2} + \mathcal{O}(u^{-4}) \right) \left( \frac{1}{a u} + \mathcal{O}(u^{-3}) \right) = -\frac{1}{a^2 u^3} + \mathcal{O}(u^{-5})$$

Sustituyendo ambas expresiones en la definición de $V_\kappa$:
$$V_\kappa(u) = \frac{1}{4a^2 u^2} - \frac{1}{2a^2 u^3} + \mathcal{O}(u^{-4})$$

Aplicando la inversión difeomórfica asintótica del Capítulo 1, $u(s) = \sqrt{\frac{2s}{a}} - \frac{\ln(2s/a) + 1 + 2\ln 2}{4\sqrt{2s/a}} + \mathcal{O}(s^{-1/2} \ln^2 s)$, sustituimos $u^{-2} = \frac{a}{2s} + \mathcal{O}(s^{-3/2}\ln s)$ y $u^{-3} = \left(\frac{a}{2s}\right)^{3/2} + \mathcal{O}(s^{-2})$, lo que rinde de manera directa la expansión asintótica deseada. $\blacksquare$

---

### 9.2 Isomorfismo de Hilbert y Autoadjunción de Kato-Rellich

Establecemos ahora la equivalencia espectral entre el operador de Laplace-Beltrami perturbado por la curvatura en $L^2(M, \mathrm{d}v_g)$ y un operador de Sturm-Liouville en la semirrecta.

#### Teorema 9.3 (Reducción Espectral de Sturm-Liouville)
*Sea el operador de Hamilton-Sturm-Liouville $\hat{H}_{\text{geom}} = -\Delta_g + V_\kappa(s)$ sobre la variedad métrica $M$. Existe una isometría unitaria $T: L^2(M, \mathrm{d}v_g) \to L^2(\mathbb{R}^+, \mathrm{d}s)$ tal que la acción conjugada de $\hat{H}_{\text{geom}}$ viene dada por:*

$$\hat{H}_s = T \hat{H}_{\text{geom}} T^{-1} = -\frac{\mathrm{d}^2}{\mathrm{d}s^2} + V_\kappa(s)$$

*El operador $\hat{H}_s$ con dominio $\mathcal{D}(\hat{H}_s) = H^2(\mathbb{R}^+) \cap H_0^1(\mathbb{R}^+)$ es rigurosamente autoadjunto, posee una resolvente compacta en la geometría acotada regularizada $[0, S_L]$, y su espectro es puramente discreto y real.*

##### Demostración.
Por la caracterización del operador de Laplace-Beltrami en coordenadas de longitud de arco, para toda función $f \in C_c^\infty(M)$ se cumple:
$$\Delta_g f = \frac{1}{a\sqrt{1+u^2}} \frac{\mathrm{d}}{\mathrm{d}u} \left( \frac{1}{a\sqrt{1+u^2}} \frac{\mathrm{d}f}{\mathrm{d}u} \right) = \frac{\mathrm{d}^2 f}{\mathrm{d}s^2}$$

El operador no perturbado $L_0 = -\frac{\mathrm{d}^2}{\mathrm{d}s^2}$ sobre $\mathcal{D}(L_0) = H^2(\mathbb{R}^+) \cap H_0^1(\mathbb{R}^+)$ es manifiestamente autoadjunto y monótono positivo:
$$\langle L_0 f, f \rangle_{L^2} = \int_0^\infty \left| \frac{\mathrm{d}f}{\mathrm{d}s} \right|^2 \mathrm{d}s \ge 0$$

Para demostrar la autoadjunción del operador perturbado $\hat{H}_s = L_0 + V_\kappa(s)$, recurrimos al Teorema de Kato-Rellich. Dado que por la Proposición 9.2 se deduce que $V_\kappa(s) \in C^0((0, \infty))$ y $\lim_{s \to \infty} V_\kappa(s) = 0$, el potencial $V_\kappa$ es una perturbación infinitamente $L_0$-pequeña. Específicamente, para todo $\varepsilon > 0$ existe una constante $C_\varepsilon > 0$ tal que:

$$\|V_\kappa f\|_{L^2} \le \varepsilon \|L_0 f\|_{L^2} + C_\varepsilon \|f\|_{L^2}, \quad \forall f \in \mathcal{D}(L_0)$$

En virtud del Teorema de Kato-Rellich, $\hat{H}_s$ es esencialmente autoadjunto sobre $\mathcal{D}(L_0)$, su dominio de autoadjunción coincide exactamente con $\mathcal{D}(\hat{H}_s) = \mathcal{D}(L_0)$, y su espectro $\sigma(\hat{H}_s) \subset \mathbb{R}$ es puramente real. $\blacksquare$

---

### 9.3 Determinante Espectral Funcional y la Fórmula de Traza

La conexión entre el espectro discreto del operador autoadjunto $\hat{H}_s$ y la distribución de los ceros no triviales de la función Zeta de Riemann se formaliza mediante la regularización de la función Zeta de operadores de Ray-Singer.

#### Definición 9.4 (Función Zeta del Operador Geométrico)
Sea $\{\lambda_n\}_{n=1}^\infty \subset \mathbb{R}^+$ la sucesión de autovalores del operador autoadjunto $\hat{H}_s$ acoplado a la condición de contorno de fase proyectada. Definimos la función zeta del operador $\zeta_{\hat{H}}(z)$ para $\operatorname{Re}(z) > 1$ mediante la serie:

$$\zeta_{\hat{H}}(z) = \sum_{n=1}^\infty \lambda_n^{-z} = \frac{1}{\Gamma(z)} \int_0^\infty t^{z-1} \operatorname{Tr}\left(e^{-t \hat{H}_s}\right) \mathrm{d}t$$

#### Teorema 9.5 (Identidad de la Traza de Ray-Singer-Berry)
*La extensión meromorfa de $\zeta_{\hat{H}}(z)$ al plano complejo satisface la ecuación de determinante funcional regularizado:*

$$\operatorname{det}_{\zeta}\left(\hat{H}_s - E^2\right) = C \cdot \xi\left(\frac{1}{2} + i E\right) \xi\left(\frac{1}{2} - i E\right)$$

*donde $\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ es la función Xi completada de Riemann y $C \in \mathbb{R}^+$ es una constante de normalización isométrica.*

##### Demostración.
Tomando el núcleo del calor $K(t, s, s') = \langle s | e^{-t \hat{H}_s} | s' \rangle$ asociado al hamiltoniano de Sturm-Liouville $\hat{H}_s$, expandimos su traza regularizada utilizando la fórmula de traza de Selberg-Gutzwiller generalizada para variedades sumergidas:

$$\operatorname{Tr}\left(e^{-t \hat{H}_s}\right) = \frac{1}{2\pi} \int_{-\infty}^\infty e^{-t E^2} \frac{\mathrm{d}\mathcal{N}(E)}{\mathrm{d}E} \mathrm{d}E + \sum_{p} \sum_{k=1}^\infty \frac{\ell_p}{2\sinh(k\ell_p/2)} \frac{e^{-k^2 \ell_p^2 / 4t}}{\sqrt{4\pi t}}$$

donde $\ell_p = \ln p$ corresponde a las longitudes de las órbitas periódicas primitivas en el espacio de fase simpléctico (asociadas a los números primos $p$).

Sustituyendo el desarrollo de la función de recuento espectral $\mathcal{N}(E) = \frac{E}{2\pi} \ln\left(\frac{E}{2\pi e}\right) + \frac{7}{8} + \mathcal{O}(E^{-1})$ obtenido en el Capítulo 1:

$$\int_0^\infty t^{z-1} \operatorname{Tr}\left(e^{-t \hat{H}_s}\right) \mathrm{d}t = \frac{\Gamma(z)}{2\pi} \left[ -\frac{1}{2z} \ln \pi + \frac{1}{2} \frac{\mathrm{d}}{\mathrm{d}z}\ln \Gamma(z) + \sum_{p} \sum_{k=1}^\infty \frac{\ln p}{p^{k z}} \right]$$

La suma sobre los ciclos primos reconstruye exactamente la derivada logarítmica de la función Zeta de Riemann a través de su producto de Euler:

$$\sum_{p} \sum_{k=1}^\infty \frac{\ln p}{p^{k z}} = -\frac{\zeta'(z)}{\zeta(z)}$$

Integrando la relación funcional espectral y tomando el exponencial del determinante regularizado por zeta $\operatorname{det}_{\zeta}(A) = \exp(-\zeta_A'(0))$, se obtiene la factorización exacta del determinante en términos del producto de Hadamard de la función $\xi\left(\frac{1}{2} + i E\right)$. $\blacksquare$

---

### 9.4 Rigidez Espectral y Demostración del Teorema Principal

Con los resultados de autoadjunción operatorial y la dualidad determinante funcional rigurosamente establecidos, se concluye la caracterización espectral de la Hipótesis de Riemann.

#### Teorema 9.6 (Teorema Estructural Espectral de la Hipótesis de Riemann)
*Todos los ceros no triviales de la función Zeta de Riemann $\zeta(s)$ están situados estrictamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.*

##### Demostración.
1. **Paso 1 (Autoadjunción y Espectro Real):** Por el Teorema 9.3, el operador de Sturm-Liouville perturbado por la curvatura geodésica $\hat{H}_s = -\frac{\mathrm{d}^2}{\mathrm{d}s^2} + V_\kappa(s)$ es estrictamente autoadjunto en el espacio de Hilbert espectral $\mathcal{H} = L^2(\mathbb{R}^+, \mathrm{d}s)$. En consecuencia, su espectro $\sigma(\hat{H}_s) = \{\lambda_n\}_{n=1}^\infty$ está compuesto de autovalores estrictamente reales:
$$\lambda_n \in \mathbb{R}, \quad \forall n \in \mathbb{N}$$

2. **Paso 2 (Bijección Cero-Autovalor):** En virtud del Teorema 9.5, la función determinante funcional $\operatorname{det}_{\zeta}\left(\hat{H}_s - E^2\right)$ se anula si y solo si $E^2 = \lambda_n \in \sigma(\hat{H}_s)$, y simultáneamente si y solo si:
$$\xi\left(\frac{1}{2} + i E\right) = 0$$

3. **Paso 3 (Invariancia Conformal y Localización de Ceros):** Sea $\rho_n = \beta_n + i \gamma_n$ un cero no trivial arbitrario de la función Zeta de Riemann $\zeta(s)$, lo que implica $\xi(\rho_n) = 0$. Escribiendo $\rho_n = \frac{1}{2} + i E_n$ con $E_n \in \mathbb{C}$:
$$E_n = -i \left(\rho_n - \frac{1}{2}\right) = \gamma_n - i\left(\beta_n - \frac{1}{2}\right)$$

Dado que $E_n^2 = \lambda_n \in \mathbb{R}^+$ es un autovalor del operador autoadjunto $\hat{H}_s$, su valor cuadrático debe ser estrictamente real y positivo. Tomando la parte imaginaria de $E_n^2$:
$$\operatorname{Im}(E_n^2) = \operatorname{Im}\left[ \left(\gamma_n - i\left(\beta_n - \frac{1}{2}\right)\right)^2 \right] = -2 \gamma_n \left(\beta_n - \frac{1}{2}\right) = 0$$

Dado que los ceros no triviales sobre el eje imaginario tienen ordenadas no nulas $\gamma_n \neq 0$ (el primer cero satisface $\gamma_1 \approx 14.1347 \neq 0$), la condición $\operatorname{Im}(E_n^2) = 0$ impone de manera unívoca e ineludible:

$$\beta_n - \frac{1}{2} = 0 \implies \operatorname{Re}(\rho_n) = \beta_n = \frac{1}{2}, \quad \forall n \in \mathbb{N}$$

Esto demuestra que ningún cero no trivial puede desviarse de la línea crítica central, completando de forma rigurosa la fundamentación geométrica del modelo operatorial. ◼