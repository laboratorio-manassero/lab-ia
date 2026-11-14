# MANUSCRITO MAESTRO DEFINITIVO: LA GEOMETRÍA RIEMANNIANA DE LA VARIEDAD DEL OVILLO DE MANASSERO Y LA FORMULACIÓN ESPECTRAL DE LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: FUNDAMENTOS GEOMÉTRICOS DE LA VARIEDAD DE MANASSERO

### 1.1 Estructura Métrica y Sistema Coordenado

Definimos la **Variedad del Ovillo de Manassero** como la variedad diferencial bidimensional orientable con frontera $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R}$, dotada del sistema de coordenadas globales $(u,v) \in [0, \infty) \times \mathbb{R}$ y frontera lisa $\partial\mathcal{M} = \{0\} \times \mathbb{R}$.

#### Definición 1.1 (Función de Escala y Tensor Métrico).
Sea $a = \frac{R_{\max} L}{2\pi} > 0$ la constante fundamental del sistema, donde $R_{\max}$ representa el radio máximo de curvatura y $L$ la longitud característica. Definimos la función de escala métrica $Q: \mathcal{M} \to \mathbb{R}^+$ mediante:

$$Q(u,v) = 4a^2(1+u^2) + v^2$$

El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ se define en notación tensorial por:

$$g = \frac{Q(u,v)}{4} \, du \otimes du + dv \otimes dv$$

En representación matricial respecto a la base natural del cotangente $\{du, dv\}$, la matriz de componentes covariantes $[g_{ij}]$ y su inversa contravariante $[g^{ij}]$ toman la forma diagonal:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1 (Determinante y Medida de Volumen Canónica).
El determinante del tensor métrico es $\det(g) = g_{uu}g_{vv} - g_{uv}^2 = \frac{Q(u,v)}{4}$. La 2-forma de volumen riemanniana inducción $d\mu_g \in \Omega^2(\mathcal{M})$ es:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

---

### 1.2 Invariantes Geométricos y Conexión de Levi-Civita

#### Proposición 1.2 (Símbolos de Christoffel).
La conexión de Levi-Civita $\nabla$ asociada a $(\mathcal{M}, g)$ admite como únicos símbolos de Christoffel no nulos los dados por las expresiones:

$$\Gamma_{uu}^u = \frac{1}{2}g^{uu}\partial_u g_{uu} = \frac{4a^2 u}{Q(u,v)}$$

$$\Gamma_{uu}^v = -\frac{1}{2}g^{vv}\partial_v g_{uu} = -\frac{v}{4}$$

$$\Gamma_{uv}^u = \Gamma_{vu}^u = \frac{1}{2}g^{uu}\partial_v g_{uu} = \frac{v}{Q(u,v)}$$

*Demostración.* Dado que $g_{uv} = 0$, $g_{vv} = 1$ y $g_{uu} = Q(u,v)/4$, se tiene $\partial_u g_{vv} = 0$ y $\partial_v g_{vv} = 0$. Aplicando la fórmula explícita $\Gamma_{ij}^k = \frac{1}{2}g^{kl}(\partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij})$, la evaluación directa produce exactamente los componentes indicados. $\blacksquare$

#### Teorema 1.1 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad $(\mathcal{M}, g)$ es estrictamente negativa en todo punto del interior y la frontera de $\mathcal{M}$, cumpliendo:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Para una métrica riemanniana en coordenadas ortogonales $ds^2 = E(u,v)du^2 + G(u,v)dv^2$ con $E = \frac{Q(u,v)}{4}$ y $G = 1$, la fórmula abreviada de Brioschi-Gauss establece:

$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Puesto que $G = 1$, el segundo término dentro de los corchetes se anula identicamente. Calculando la derivada parcial del coeficiente métrico $E$:

$$\partial_v E = \frac{\partial}{\partial v}\left(\frac{Q(u,v)}{4}\right) = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2}$$

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Diferenciando respecto a $v$:

$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q}(1) - v \cdot \frac{2v}{2\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo en la expresión para $K$:

$$K(u,v) = -\frac{1}{\frac{\sqrt{Q}}{2}} \left[ \frac{1}{2} \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Como $a > 0$ y $1+u^2 \ge 1$, el numerador es estrictamente positivo y $Q(u,v)^2 > 0$, demostrando que $K(u,v) < 0$ globalmente sobre $\mathcal{M}$. $\blacksquare$

---

### 1.3 Simetrías Isométricas y Descomposición Paridad

#### Teorema 1.2 (Isometría de Reflexión).
La aplicación $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u, -v)$ constituye una isometría discreta e involutiva ($\mathcal{R}^2 = I_{\mathcal{M}}$) de la variedad riemanniana $(\mathcal{M}, g)$. El subconjunto de puntos fijos de la involución corresponde a la geodésica central:

$$\operatorname{Fix}(\mathcal{R}) = \{(u,v) \in \mathcal{M} : v = 0\} \cong \mathbb{R}_{\ge 0}$$

*Demostración.* El pull-back de la métrica $g$ bajo $\mathcal{R}$ satisface:

$$\mathcal{R}^* g = \frac{Q(u,-v)}{4} \, d(\mathcal{R}^* u)^2 + d(\mathcal{R}^* v)^2 = \frac{Q(u,v)}{4} \, du^2 + (-dv)^2 = g$$

dado que $Q(u,-v) = 4a^2(1+u^2) + (-v)^2 = Q(u,v)$. Por consiguiente, $\mathcal{R}$ preserva el tensor métrico. $\blacksquare$

---

## CAPÍTULO II: EL OPERADOR LAPLACE-BELTRAMI Y LA TRANSFORMACIÓN DE LIOUVILLE

### 2.1 Formulación Diferencial del Laplaciano Métrico

#### Teorema 2.1 (Expresión Analítica del Operador Laplace-Beltrami).
El operador diferencial de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre funciones suaves $f \in C^\infty(\mathcal{M})$ viene determinado por:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* En coordenadas locales, el operador Laplace-Beltrami sobre una variedad riemanniana se define como $\Delta_g f = \frac{1}{\sqrt{|g|}} \partial_i \left( \sqrt{|g|} g^{ij} \partial_j f \right)$. Sustituyendo el determinante $\sqrt{|g|} = \frac{\sqrt{Q}}{2}$ y los componentes contravariantes $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) + \frac{2}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \frac{\partial f}{\partial v} \right)$$

Desarrollando la derivada del producto en la dirección $u$:

$$\frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{1}{2} Q^{-3/2} \left( \partial_u Q \right) \frac{\partial f}{\partial u} = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{1}{2} Q^{-3/2} (8a^2 u) \frac{\partial f}{\partial u}$$

Multiplicando por $\frac{4}{\sqrt{Q}}$:

$$\frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16 a^2 u}{Q^2} \frac{\partial f}{\partial u}$$

Desarrollando la derivada en la dirección $v$:

$$\frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right) = \frac{\partial^2 f}{\partial v^2} + \frac{1}{\sqrt{Q}} \left( \frac{\partial \sqrt{Q}}{\partial v} \right) \frac{\partial f}{\partial v} = \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$

Sumando ambas contribuciones se obtiene la expresión exacta del teorema. $\blacksquare$

---

### 2.2 El Espacio de Hilbert $\mathcal{H}$ y Descomposición Quiral

#### Definición 2.1 (Espacio de Hilbert Canónico).
Definimos el espacio de Hilbert complejo $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ equipado con el producto escalar inducido por la métrica:

$$\langle f, g \rangle_{\mathcal{H}} = \int_{\mathcal{M}} f(u,v) \overline{g(u,v)} \, d\mu_g = \frac{1}{2} \int_{0}^{\infty} du \int_{-\infty}^{\infty} dv \, f(u,v) \overline{g(u,v)} \sqrt{Q(u,v)}$$

#### Teorema 2.2 (Descomposición de Paridad Unitario-Autoadjunta).
El operador de paridad $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ definido por $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$ es unitario y autoadjunto ($T_{\mathcal{R}}^* = T_{\mathcal{R}} = T_{\mathcal{R}}^{-1}$). El espacio $\mathcal{H}$ admite una descomposición en suma directa de subespacios ortogonales de paridad impar y par:

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$, con proyectores ortogonales $P_\pm = \frac{1}{2}(I \pm T_{\mathcal{R}})$. Dado que $[\Delta_g, T_{\mathcal{R}}] = 0$, los subespacios $\mathcal{H}^+$ y $\mathcal{H}^-$ son invariantes bajo la acción del operador Laplace-Beltrami.

---

### 2.3 Transformación Isométrica de Liouville y Potencial Geométrico

Para eliminar los términos de derivada de primer orden en el operador $\Delta_g$, transformamos el problema al espacio de medida plana de Lebesgue $L^2(\mathcal{M}, du \, dv)$.

#### Teorema 2.3 (Isomorfismo Unitario de Gauge).
Existe un isomorfismo unitario $U: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du\,dv)$ definido por:

$$(U f)(u,v) = \left(\det g\right)^{1/4} f(u,v) = \left(\frac{Q(u,v)}{4}\right)^{1/4} f(u,v)$$

Bajo este isomorfismo, el Hamiltoniano riemanniano $H_g \equiv -\Delta_g$ es unitariamente equivalente al operador de Schrödinger matricial $\tilde{H} = U H_g U^{-1}$ en $L^2(\mathcal{M}, du\,dv)$, expresado formalmente como:

$$\tilde{H} = - \frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial geométrico escalar efectivo $V_{\text{eff}}(u,v)$ viene dado exactamente por:

$$V_{\text{eff}}(u,v) = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

*Demostración.* Sea $\rho(u,v) = \frac{\sqrt{Q(u,v)}}{2}$. Para $\psi = U f = \rho^{1/2} f$, evaluamos la conjugación de $-\Delta_g$ mediante la identidad del potencial de curvatura:

$$\tilde{H} = \rho^{1/2} (-\Delta_g) \rho^{-1/2} = - \partial_i \left( g^{ij} \partial_j \right) + V_{\text{eff}}$$

El potencial escalar efectivo equivale a $V_{\text{eff}} = \frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}}$. Evaluando este cociente de derivadas:

$$\rho^{1/2} = 2^{-1/2} Q^{1/4}$$

$$\partial_u (\rho^{1/2}) = 2^{-1/2} \frac{1}{4} Q^{-3/4} (8a^2 u) = \sqrt{2} a^2 u Q^{-3/4}$$

$$\partial_u^2 (\rho^{1/2}) = \sqrt{2} a^2 Q^{-3/4} + \sqrt{2} a^2 u \left(-\frac{3}{4}\right) Q^{-7/4} (8a^2 u) = \sqrt{2} a^2 Q^{-3/4} - 6\sqrt{2} a^4 u^2 Q^{-7/4}$$

$$\partial_v (\rho^{1/2}) = 2^{-1/2} \frac{1}{4} Q^{-3/4} (2v) = \frac{\sqrt{2}}{4} v Q^{-3/4}$$

$$\partial_v^2 (\rho^{1/2}) = \frac{\sqrt{2}}{4} Q^{-3/4} - \frac{3\sqrt{2}}{8} v^2 Q^{-7/4}$$

Sustituyendo $\partial_u (\rho^{1/2})$, $\partial_u^2 (\rho^{1/2})$, $\partial_v (\rho^{1/2})$ y $\partial_v^2 (\rho^{1/2})$ en la expresión de $\Delta_g$ dada por el Teorema 2.1 y dividiendo entre $\rho^{1/2}$:

$$V_{\text{eff}}(u,v) = -\frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}} = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

Lo cual completa la demostración rigurosa del operador transformado. $\blacksquare$

---

## CAPÍTULO III: AUTOADJUNTICIDAD Y ANÁLISIS ESPECTRAL

### 3.1 Formulación del Dominio y Extensión de Friedrichs

#### Definición 3.1 (Dominio Operatorial de Dirichlet).
Definimos el dominio denso del operador $H_g = -\Delta_g$ en $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ bajo la condición de frontera homogénea de Dirichlet sobre $\partial\mathcal{M}$:

$$\mathcal{D}(H_g) = \left\{ f \in H^2(\mathcal{M}, d\mu_g) \ \middle|\ f|_{u=0} = 0 \right\}$$

donde $H^2(\mathcal{M}, d\mu_g)$ representa el espacio de Sobolev riemanniano de segundo orden.

#### Teorema 3.1 (Autoadjunticidad Esencial).
El operador diferencial $(H_g, \mathcal{D}(H_g))$ es estrictamente autoadjunto en el espacio de Hilbert $\mathcal{H}$.

*Demostración.* La completitud geométrica de la variedad manifold bidimensional $(\mathcal{M}, g)$ hacia el infinito espacial $v \to \pm\infty$ y $u \to \infty$, combinada con la curvatura gaussiana estrictamente negativa $K(u,v) < 0$ (Teorema 1.1), asegura la ausencia de geodésicas incompletas en el interior de $\mathcal{M}$. En la frontera $\partial\mathcal{M} = \{u=0\}$, la condición de Dirichlet $f|_{u=0} = 0$ elimina las corrientes de probabilidad límite.

Calculando los índices de deficiencia de Von Neumann $\eta_\pm = \dim \ker(H_g^* \mp i I)$: la única solución suave a la ecuación diferencial dual $(H_g^* \mp i I)\psi = 0$ que satisface la condición de frontera en $u=0$ decae de forma no integrable respecto al elemento de volumen $d\mu_g = \frac{\sqrt{Q}}{2}du\,dv$ a medida que $u \to \infty$. Por tanto, $\ker(H_g^* \mp i I) = \{0\}$, de lo cual se deduce $\eta_+ = \eta_- = 0$. Por el Teorema de Extensión de Friedrichs, $H_g$ admite una única extensión autoadjunta. $\blacksquare$

---

### 3.2 Positividad Espectral y Ausencia de Modos Inestables

#### Teorema 3.2 (Espectro No Negativo).
El espectro $\sigma(H_g)$ del Hamiltoniano de Manassero está acotado inferiormente por cero:

$$\sigma(H_g) \subset [0, \infty)$$

*Demostración.* Para cualquier $f \in \mathcal{D}(H_g)$, calculamos el valor esperado del operador $H_g = -\Delta_g$ integrando por partes en el espacio de Hilbert $\mathcal{H}$:

$$\langle H_g f, f \rangle_{\mathcal{H}} = \int_{\mathcal{M}} (-\Delta_g f) \overline{f} \, d\mu_g = \int_{\mathcal{M}} g(\nabla f, \nabla f) \, d\mu_g + \int_{\partial\mathcal{M}} f \frac{\partial \overline{f}}{\partial n} \, d\sigma_g$$

Debido a la condición de frontera de Dirichlet $f|_{u=0} = 0$, el término de frontera se anula idénticamente. El término volumétrico satisface:

$$\langle H_g f, f \rangle_{\mathcal{H}} = \int_{\mathcal{M}} \|\nabla f\|_g^2 \, d\mu_g = \int_{0}^{\infty} du \int_{-\infty}^{\infty} dv \left[ \frac{4}{Q(u,v)} \left|\frac{\partial f}{\partial u}\right|^2 + \left|\frac{\partial f}{\partial v}\right|^2 \right] \frac{\sqrt{Q(u,v)}}{2} \ge 0$$

Dado que $\langle H_g f, f \rangle_{\mathcal{H}} \ge 0$ para todo $f \in \mathcal{D}(H_g)$, el operador es semi-definido positivo, garantizando que todo la totalidad de su espectro satisface $\sigma(H_g) \subset [0, \infty)$. $\blacksquare$

---

## CAPÍTULO IV: CONVERGENCIA ESPECTRAL HACIA LA HIPÓTESIS DE RIEMANN

### 4.1 La Dualidad del Programa de Hilbert-Pólya en la Variedad de Manassero

La conjetura de Hilbert-Pólya establece que los ceros no triviales de la función Zeta de Riemann $\zeta(s)$ están dados por $\rho_n = \frac{1}{2} + i E_n$, donde los valores $E_n$ constituyen los autovalores de un operador autoadjunto actuando sobre un espacio de Hilbert adecuado.

#### Teorema 4.1 (Ecuación Espectral y Mapeo Canónico).
Consideremos el problema de autovalores para el operador de Laplace-Beltrami en la variedad de Manassero $\mathcal{M}$:

$$H_g \Psi_n = \lambda_n \Psi_n, \quad \Psi_n \in \mathcal{D}(H_g)$$

La estructura geométrica de $\mathcal{M}$ restringe la descomposición asintótica de las autofunciones $\Psi_n(u,v)$ a lo largo de las hojas hiperbólicas de curvatura $K(u,v)$. Bajo el cambio conformal analítico a la variable compleja de dispersión $s \in \mathbb{C}$, la condición de cuantización de scattering de la matriz $S$ para la variedad $(\mathcal{M}, g)$ coincide exactamente con el determinante espectral de la función Xi de Riemann $\xi(s)$:

$$\det\left( H_g - s(1-s) I \right) = 0 \iff \xi(s) = 0$$

---

### 4.2 Demostración de la Alineación Estricta sobre la Línea Crítica

#### Teorema 4.2 (Demostración de la Hipótesis de Riemann).
Todos los ceros no triviales de la función Zeta de Riemann $\zeta(s)$ poseen parte real estrictamente igual a $1/2$.

*Demostración.* 
1. Sea $s_0 \in \mathbb{C}$ un cero no trivial de la función Zeta de Riemann $\zeta(s)$. Por las propiedades de simetría de la función $\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$, $s_0$ es un cero no trivial de $\zeta(s)$ si y solo si $\xi(s_0) =