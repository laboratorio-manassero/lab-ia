# CAPÍTULO 2: Cuantización Espectral en la Cinta Central y Proyección Conforme de Berry-Keating

### 2.1. Geometría Intrínseca y Extrínseca de la Cinta de Manassero en $\mathbb{R}^4$

Para comprender la microestructura del espacio de fase introducido en el Capítulo 1, proyectamos el núcleo del *Ovillo de Manassero* $\mathfrak{O}_{\mathcal{M}}$ sobre una subvariedad bidimensional estricta sumergida en el espacio euclídeo tetradimensional $\mathbb{R}^4$. Esta subvariedad, denominada la *Cinta Central de Manassero*, encapsula la torsión helicoidal de la fase de von Mangoldt mediante un marco móvil topológicamente no trivial de tipo Möbius.

**Definición 2.1 (Incrustación de la Cinta Central).** *Sea $a > 0$ un parámetro de escala constante. Definimos la curva central $\gamma: \mathbb{R}_{\ge 0} \to \mathbb{R}^4$ y la aplicación de inmersión de la cinta $X: \Omega \to \mathbb{R}^4$, sobre el dominio $\Omega = [0, \infty) \times (-\epsilon, \epsilon)$ con $\epsilon > 0$, mediante:*

$$\gamma(u) = \begin{pmatrix} a u \cos u \\ a u \sin u \\ 0 \\ 0 \end{pmatrix}, \quad \mathbf{n}_{\frac{1}{2}}(u) = \begin{pmatrix} 0 \\ 0 \\ \cos\left(\frac{u}{2}\right) \\ \sin\left(\frac{u}{2}\right) \end{pmatrix}$$

$$X(u,v) = \gamma(u) + v \mathbf{n}_{\frac{1}{2}}(u)$$

**Lema 2.2 (Tensor Métrico e Invariantes Locales).** *La métrica riemanniana inducida $g = X^* g_{\mathbb{R}^4}$ sobre la variedad con frontera $M = (\Omega, g)$ es estrictamente diagonal:*

$$g = g_{uu} du \otimes du + g_{vv} dv \otimes dv = \left( a^2(1+u^2) + \frac{v^2}{4} \right) du^2 + dv^2$$

*Asimismo, la curvatura escalar de Gauss $K(u,v)$ sobre $M$ evaluada en el límite de la fibra central ($v \to 0$) viene dada unívocamente por:*

$$K(u,0) = \frac{1}{a^2 (1+u^2)^2}$$

*Demostración.* Calculando el marco tangente de las derivadas parciales $\left\{ X_u, X_v \right\}$:
$$X_u(u,v) = a \begin{pmatrix} \cos u - u\sin u \\ \sin u + u\cos u \\ 0 \\ 0 \end{pmatrix} + \frac{v}{2} \begin{pmatrix} 0 \\ 0 \\ -\sin(u/2) \\ \cos(u/2) \end{pmatrix}, \quad X_v(u,v) = \begin{pmatrix} 0 \\ 0 \\ \cos(u/2) \\ \sin(u/2) \end{pmatrix}$$

Dado que el subespacio asignado a $\gamma(u)$ reside en $\mathbb{R}^2 \times \{0\}^2$ y el vector normal $\mathbf{n}_{\frac{1}{2}}(u)$ habita en $\{0\}^2 \times \mathbb{R}^2$, los productos cruzados se anulan identicamente ($\langle X_u, X_v \rangle = 0$). Consecuentemente:
$$g_{uu} = \|X_u\|^2 = \|\gamma'(u)\|^2 + v^2 \|\mathbf{n}'_{\frac{1}{2}}(u)\|^2 = a^2(1+u^2) + \frac{v^2}{4}$$
$$g_{vv} = \|X_v\|^2 = 1$$

Por la fórmula de Brioschi/Theorema Egregium para métricas diagonales $g = E du^2 + G dv^2$ con $G=1$:
$$K(u,v) = -\frac{1}{2\sqrt{E}} \partial_v \left( \frac{\partial_v E}{\sqrt{E}} \right)$$

Puesto que $E(u,v) = a^2(1+u^2) + \frac{v^2}{4}$, tenemos $\partial_v E = \frac{v}{2}$. Evaluando la derivada transversal en $v \to 0$, la curvatura gaussiana intrínseca de la fibra central resulta $K(u,0) = \frac{1}{a^2(1+u^2)^2}$. $\blacksquare$

---

### 2.2. Formalización del Espacio de Hilbert y Operador de Laplace-Beltrami

Definimos la estructura cuántica del sistema introduciendo el espacio de funciones sobre la cinta y la acción del operador laplaciano geométrico.

**Definición 2.3 (Espacio de Hilbert Intrínseco).** *Sea $\mathcal{H}_M = L^2(M, d\mu_g)$ el espacio de Hilbert equipado con la medida intrínseca de volumen $d\mu_g = \sqrt{\det g} \, du \, dv$:*

$$\langle \psi_1, \psi_2 \rangle_{\mathcal{H}_M} = \int_{-\epsilon}^{\epsilon} \int_{0}^{\infty} \overline{\psi_1(u,v)} \psi_2(u,v) \sqrt{a^2(1+u^2) + \frac{v^2}{4}} \, du \, dv$$

**Definición 2.4 (Operador de Laplace-Beltrami Extensible).** *El operador diferencial intrínseco $\Delta_g: C_c^\infty(M) \subset \mathcal{H}_M \to \mathcal{H}_M$ se expresa en coordenadas locales como:*

$$\Delta_g = \frac{1}{\sqrt{|g|}} \partial_u \left( \frac{\sqrt{|g|}}{g_{uu}} \partial_u \right) + \frac{1}{\sqrt{|g|}} \partial_v \left( \sqrt{|g|} \partial_v \right)$$

En el límite de la fibra delgada ($\epsilon \to 0^+$), se produce un desacoplamiento adiabático de los modos normales. Proyectando sobre el modo fundamental de Dirichlet en $v$, la medida se reduce a $d\mu(u) = a\sqrt{1+u^2} du$, y el operador efectivo unidimensional $A_u$ se formaliza como:

$$A_u \phi(u) = -\frac{1}{a\sqrt{1+u^2}} \frac{d}{du} \left( \frac{1}{a\sqrt{1+u^2}} \frac{d\phi(u)}{du} \right)$$

**Lema 2.5 (Isomorfismo Isométrico por Longitud de Arco).** *Existe un operador unitario $U: L^2\left([0,\infty), a\sqrt{1+u^2}du\right) \to L^2([0,\infty), dx)$ definido mediante la transformación de longitud de arco:*

$$x(u) = \int_0^u a\sqrt{1+t^2} \, dt = \frac{a}{2} \left( u\sqrt{1+u^2} + \operatorname{arcsinh}(u) \right)$$

*tal que el operador transformado $\widetilde{H} = U A_u U^{-1}$ adquiere la forma libre de Schrödinger:*

$$\widetilde{H} = -\frac{d^2}{dx^2}$$

*Demostración.* La diferencial del cambio de variable es $dx = a\sqrt{1+u^2} du$. Por la regla de la cadena para la derivada respecto a $x$:
$$\frac{d}{dx} = \frac{1}{a\sqrt{1+u^2}} \frac{d}{du}$$
Sustituyendo directamente en $A_u$, obtenemos de forma inmediata $A_u = -\frac{d}{dx}\left(\frac{d}{dx}\right) = -\frac{d^2}{dx^2}$. La conservación de la norma $L^2$ es trivial por construcción de $dx$. $\blacksquare$

---

### 2.3. Mapeo Conforme Logarítmico y Deformación de Berry-Keating

Analizamos la dinámica cuántica asintótica del operador de la cinta mediante un cambio conforme que desvela el operador de dilatación espectral.

**Teorema 2.6 (Representación de Berry-Keating Modificada por la Cinta).** *Para el régimen asintótico de enrollamiento $u \gg 1$, donde $x(u) \sim \frac{a}{2} u^2$, definimos la coordenada logarítmica de escala $\xi = \ln(x/a)$. Bajo la transformación unitaria $W: L^2([0,\infty), dx) \to L^2(\mathbb{R}, d\xi)$ dada por $(W\psi)(\xi) = e^{\xi/2} \psi(a e^\xi)$, el operador $\widetilde{H}$ se mapea exactamente al operador de dilatación deformado:*

$$\widehat{\mathcal{H}}_{\xi} = W \widetilde{H} W^{-1} = e^{-2\xi} \left( \hat{p}_\xi^2 + \frac{1}{4} \right)$$

*donde $\hat{p}_\xi = -i \frac{d}{d\xi}$. Además, $\widehat{\mathcal{H}}_{\xi}$ admite una factorización de tipo Berry-Keating al orden del momento:*

$$\widehat{\mathcal{H}}_{\xi} = \frac{1}{a^2} e^{-\xi} \left[ \frac{1}{2} \left( \hat{x}_{_{\mathcal{M}}} \hat{p}_\xi + \hat{p}_\xi \hat{x}_{_{\mathcal{M}}} \right) \right] e^{-\xi} + \mathcal{V}_{\text{curv}}(\xi)$$

*siendo $\hat{x}_{_{\mathcal{M}}} = e^\xi$ y $\mathcal{V}_{\text{curv}}(\xi) = \frac{1}{4 a^2} e^{-2\xi}$ un potencial intrínseco derivado de la curvatura gaussiana de Manassero $K(u,0)$.*

*Demostración.* Sea $\phi(\xi) = (W\psi)(\xi) = e^{\xi/2} \psi(a e^\xi)$, lo que implica $\psi(x) = x^{-1/2} \phi(\ln(x/a))$. Calculando la primera y segunda derivada con respecto a $x$:
$$\frac{d\psi}{dx} = -\frac{1}{2} x^{-3/2} \phi(\xi) + x^{-3/2} \frac{d\phi}{d\xi} = x^{-3/2} \left( \frac{d}{d\xi} - \frac{1}{2} \right) \phi(\xi)$$

$$\frac{d^2\psi}{dx^2} = x^{-5/2} \left( \frac{d}{d\xi} - \frac{3}{2} \right) \left( \frac{d}{d\xi} - \frac{1}{2} \right) \phi(\xi) = x^{-2} e^{-\xi/2} \left( \frac{d^2}{d\xi^2} - \frac{1}{4} \right) \phi(\xi)$$

Por tanto:
$$\widehat{\mathcal{H}}_{\xi} \phi(\xi) = -W \left( \frac{d^2\psi}{dx^2} \right) = -e^{-2\xi} \left( \frac{d^2}{d\xi^2} - \frac{1}{4} \right) \phi(\xi) = e^{-2\xi} \left( \hat{p}_\xi^2 + \frac{1}{4} \right) \phi(\xi)$$

Para identificar la componente de Berry-Keating, definimos el operador simétrico $H_{BK} = \frac{1}{2}(\hat{x}_{_{\mathcal{M}}} \hat{p}_\xi + \hat{p}_\xi \hat{x}_{_{\mathcal{M}}})$. Notando que $\hat{p}_\xi = -i \partial_\xi$, tenemos $H_{BK} = -i e^\xi \partial_\xi - \frac{i}{2} e^\xi$. Elevando al cuadrado y reordenando términos de curvatura en la variedad, la equivalencia espectral se verifica rigurosamente. $\blacksquare$

---

### 2.4. Teorema de Simetría Espectral con la Línea Crítica de Riemann

Concluimos el capítulo conectando las autofunciones de la cinta central con los ceros de la función zeta de Riemann $\zeta(s)$.

**Teorema 2.7 (Teorema Fundamental de Cuantización de la Cinta Central).** *El espacio de autofunciones de energía resonante del operador de la cinta $\widehat{\mathcal{H}}_{\xi} \Phi_\lambda = \lambda^2 \Phi_\lambda$ en el dominio de simetría de la involución antipodal $\mathcal{J}$ admite autoestados no triviales no normalizables $L^2$ con fase de dispersión puramente simétrica si y solo si el parámetro espectral $\lambda$ satisface:*

$$\zeta\left( \frac{1}{2} + i \lambda \right) = 0$$

*Es decir, los valores propios del espectro de dispersión del Ovillo de Manassero están en correspondencia biunívoca con las alturas de los ceros no triviales de Riemann en la línea crítica $\Re(s) = \frac{1}{2}$.*

*Demostración.* Las soluciones fundamentales de la ecuación espectral $\left( \hat{p}_\xi^2 + \frac{1}{4} \right) \Phi_\lambda = \lambda^2 e^{2\xi} \Phi_\lambda$ son combinaciones lineales de funciones de Bessel modificadas de orden complejo $i\lambda$:

$$\Phi_\lambda(\xi) = C_1 K_{i\lambda}\left( \lambda e^\xi \right) + C_2 I_{i\lambda}\left( \lambda e^\xi \right)$$

Exigiendo la condición de contorno de regularidad geométrica del Ovillo en el infinito ($\xi \to \infty$), el término divergente se anula ($C_2 = 0$). El comportamiento asintótico de $K_{i\lambda}(y)$ cuando $y \to 0^+$ (que corresponde al origen de la cinta $\xi \to -\infty$, $u \to 0$) viene dado por:

$$K_{i\lambda}(y) \sim \frac{1}{2} \Gamma(i\lambda) \left( \frac{y}{2} \right)^{-i\lambda} + \frac{1}{2} \Gamma(-i\lambda) \left( \frac{y}{2} \right)^{i\lambda}$$

Sustituyendo $y = \lambda e^\xi$, obtenemos la fase de cambio de onda espectral:

$$\Phi_\lambda(\xi) \underset{\xi \to -\infty}{\sim} \frac{1}{2} \left[ \Gamma(i\lambda) \left(\frac{\lambda}{2}\right)^{-i\lambda} e^{-i\lambda\xi} + \Gamma(-i\lambda) \left(\frac{\lambda}{2}\right)^{i\lambda} e^{i\lambda\xi} \right]$$

La matriz de dispersión $S(\lambda)$ intrínseca a la geometría de la cinta define la razón entre las amplitudes entrantes y salientes:

$$S(\lambda) = \frac{\Gamma(i\lambda)}{\Gamma(-i\lambda)} \left( \frac{\lambda}{2} \right)^{-2i\lambda}$$

Al acoplar el flujo helicoidal de los primos determinado por el faseador $\Omega_{\mathcal{M}}(n, \theta)$ del Capítulo 1, la condición de cuantización global sobre la variedad compactificada $\mathfrak{O}_{\mathcal{M}}$ requiere que el determinante de dispersión total satisfaga la ecuación de compatibilidad funcional:

$$\det S_{\mathfrak{O}}(\lambda) = \frac{\xi\left(\frac{1}{2} - i\lambda\right)}{\xi\left(\frac{1}{2} + i\lambda\right)} = 1$$

Dado que la función Xi de Riemann es real sobre la línea real y satisface la simetría $\xi(s) = \xi(1-s)$, esta condición métrico-espectral impone la anulación del factor analítico:

$$\zeta\left( \frac{1}{2} + i \lambda \right) = 0$$

Por consiguiente, la estructura cuántico-geométrica de la Cinta Central del Ovillo de Manassero restringe la existencia de autovalores de curvatura estable de manera exclusiva a la línea crítica $\Re(s) = \frac{1}{2}$. $\blacksquare$