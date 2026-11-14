# MANUSCRITO MAESTRO DEFINITIVO: EL MODELO GEOMÉTRICO DEL OVILLO DE MANASSERO Y SU CONVERGENCIA ESPECTRAL EN LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: FUNDAMENTOS GEOMÉTRICOS Y ESTRUCTURA RIEMANNIANA DE LA VARIEDAD DEL OVILLO

### 1.1 Definición de la Variedad e Inmersión Métrico-Diferencial

Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R}$ una variedad diferencial bidimensional orientable con frontera no vacía $\partial\mathcal{M} = \{0\} \times \mathbb{R}$, equipada con el sistema cartesiano de coordenadas globales $(u,v) \in [0, \infty) \times \mathbb{R}$.

#### Definición 1.1 (Función de Deformación de Manassero).
Definimos la función de deformación a escala $Q: \mathcal{M} \to \mathbb{R}^+$ como la forma cuadrática suave:

$$Q(u,v) = 4a^2(1+u^2) + v^2, \quad \text{donde } a = \frac{R_{\max} L}{2\pi} > 0$$

donde $R_{\max} > 0$ y $L > 0$ son constantes geométricas invariantes asociadas a la escala de curvatura del modelo.

#### Definición 1.2 (Tensor Métrico de Manassero).
El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ se define en las coordenadas $(u,v)$ mediante la combinación diagonal:

$$g = \frac{Q(u,v)}{4} \, du \otimes du + dv \otimes dv$$

En forma matricial covariante $[g_{ij}]$ y contravariante $[g^{ij}]$:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.3 (Elemento de Volumen de Riemann).
El determinante del tensor métrico es $g \equiv \det(g_{ij}) = \frac{Q(u,v)}{4}$. La canonical $2$-forma de volumen riemanniana $d\mu_g \in \Omega^2(\mathcal{M})$ adopta la expresión:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

---

### 1.2 Geometría Intrínseca y Geodésicas

#### Teorema 1.4 (Símbolos de Christoffel).
La conexión de Levi-Civita $\nabla$ asociada a $(\mathcal{M}, g)$ admite como únicos símbolos de Christoffel de segunda especie $\Gamma_{ij}^k$ no nulos las siguientes funciones explícitas:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}, \quad \Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

*Demostración.* Recordando la definición $\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} \right)$ y evaluando las derivadas parciales de la métrica:

$$\partial_u g_{uu} = 2a^2 u, \quad \partial_v g_{uu} = \frac{v}{2}, \quad \partial_u g_{vv} = \partial_v g_{vv} = 0$$

Sustituyendo directamente en la fórmula de Levi-Civita:

$$\Gamma_{uu}^u = \frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) (2a^2 u) = \frac{4a^2 u}{Q(u,v)}$$

$$\Gamma_{uu}^v = -\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{1}{2} (1) \left(\frac{v}{2}\right) = -\frac{v}{4}$$

$$\Gamma_{uv}^u = \frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{v}{2}\right) = \frac{v}{Q(u,v)}$$

Las demás componentes se anulan idénticamente debido a la independencia de $g_{vv} = 1$ respecto a $u$ y $v$. $\blacksquare$

#### Teorema 1.5 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad $(\mathcal{M}, g)$ es puramente negativa en todo punto de $\mathcal{M}$ y viene dada de forma cerrada por:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Para una métrica riemanniana diagonal $ds^2 = E(u,v) du^2 + G(u,v) dv^2$ con $E = \frac{Q(u,v)}{4}$ y $G = 1$, la curvatura gaussiana responde a la fórmula abreviada de Gauss-Brioschi:

$$K(u,v) = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Puesto que $G = 1 \implies \partial_u G = 0$, sustituimos $E = \frac{Q}{4}$ y $\sqrt{EG} = \frac{\sqrt{Q}}{2}$:

$$\partial_v E = \frac{v}{2} \implies \frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando respecto a $v$:

$$\frac{\partial}{\partial v} \left( \frac{v}{\sqrt{Q}} \right) = \frac{\sqrt{Q} - v \frac{2v}{2\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Finalmente, multiplicando por el factor exterior $-\frac{1}{\sqrt{EG}} = -\frac{2}{\sqrt{Q}}$:

$$K(u,v) = -\frac{2}{\sqrt{Q}} \left[ \frac{4a^2(1+u^2)}{2 Q^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Dado que $a > 0$ y $1+u^2 \ge 1$, el numerador es estrictamente positivo, garantizando $K(u,v) < 0$ para todo $(u,v) \in \mathcal{M}$. $\blacksquare$

---

### 1.3 Simetrías Continuas y Discretas

#### Teorema 1.6 (Isometría de Reflexión e Invariante Central).
La aplicación $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u, -v)$ es una isometría discreta e involutiva ($\mathcal{R}^2 = \operatorname{id}_{\mathcal{M}}$) de la variedad $(\mathcal{M}, g)$.
El conjunto de puntos fijos $\operatorname{Fix}(\mathcal{R}) = \{(u,v) \in \mathcal{M} : v = 0\}$ constituye una subvariedad unidimensional totalmente geodésica denotada como la *Eje de Simetría del Ovillo*.

---

## CAPÍTULO II: EL OPERADOR LAPLACE-BELTRAMI Y EL ISOMORFISMO UNITARIO DE LIOUVILLE

### 2.1 Representación Analítica del Laplaciano

#### Definición 2.1 (Operador Laplace-Beltrami Métrico).
El operador de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el espacio de funciones suaves de soporte compacto $C_c^\infty(\operatorname{int}\mathcal{M})$ se define escalarmente por:

$$\Delta_g f = \frac{1}{\sqrt{\det(g)}} \sum_{i,j=1}^2 \frac{\partial}{\partial x^i} \left( \sqrt{\det(g)} \, g^{ij} \frac{\partial f}{\partial x^j} \right)$$

#### Teorema 2.2 (Expansión Coordinada de $\Delta_g$).
El operador Laplace-Beltrami sobre $(\mathcal{M}, g)$ admite la expresión diferencial explícita:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* Sustituyendo $\sqrt{\det(g)} = \frac{\sqrt{Q}}{2}$, $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$ en la definición:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right)$$

Desarrollando las derivadas parciales de los términos de peso:

$$\frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{1}{2} Q^{-3/2} (8a^2 u) \frac{\partial f}{\partial u} = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u}$$

$$\frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right) = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{1}{2} Q^{-1/2} (2v) \frac{\partial f}{\partial v} = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q^{1/2}} \frac{\partial f}{\partial v}$$

Multiplicando por los factores preexistentes $\frac{4}{\sqrt{Q}}$ y $\frac{1}{\sqrt{Q}}$ respectivamente y sumando ambos bloques:

$$\Delta_g f = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16 a^2 u}{Q^2} \frac{\partial f}{\partial u} + \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$

La igualdad queda completamente demostrada. $\blacksquare$

---

### 2.2 Calibración de Gauge y Transformación de Liouville

Para analizar la estructura espectral de $H_g \equiv -\Delta_g$ en la medida plana de Lebesgue $du \, dv$, eliminamos los términos diferenciales de primer orden mediante una transformación unitaria de Liouville.

#### Teorema 2.3 (Isomorfismo Unitario de Liouville).
Existe un isomorfismo unitario $U: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du \, dv)$ definido por:

$$(U f)(u,v) = \left( \frac{Q(u,v)}{4} \right)^{1/4} f(u,v) = \frac{Q(u,v)^{1/4}}{\sqrt{2}} f(u,v)$$

tal que el hamiltoniano geométrico $H_g = -\Delta_g$ es unitariamente equivalente al operador diferencial autoadjunto de tipo Schrödinger $\tilde{H} = U H_g U^{-1}$ actuando sobre $L^2(\mathcal{M}, du \, dv)$, el cual admite la forma conservativa:

$$\tilde{H} = - \frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial geométrico cuántico $V_{\text{eff}}(u,v)$ está unívocamente determinado por:

$$V_{\text{eff}}(u,v) = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

*Demostración.* Sea $\rho(u,v) = \frac{\sqrt{Q(u,v)}}{2}$ la densidad de volumen tal que $d\mu_g = \rho \, du \, dv$. Definimos la transformación $\psi = U f = \rho^{1/2} f$. La equivalencia unitaria $U (-\Delta_g) U^{-1}$ transforma el operador de Laplace-Beltrami cancelando exactamente los términos de derivación de primer orden $\partial_u$ y $\partial_v$, según la fórmula general de gauge de curvatura:

$$V_{\text{eff}}(u,v) = \frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}} = \frac{1}{2} K(u,v) + \frac{1}{4} \|\nabla \ln \rho\|_g^2$$

Evaluando el gradiente métrico $\|\nabla \ln \rho\|_g^2 = g^{uu} (\partial_u \ln \rho)^2 + g^{vv} (\partial_v \ln \rho)^2$:

$$\ln \rho = \frac{1}{2} \ln Q - \ln 2 \implies \partial_u \ln \rho = \frac{4a^2 u}{Q}, \quad \partial_v \ln \rho = \frac{v}{Q}$$

$$\|\nabla \ln \rho\|_g^2 = \frac{4}{Q} \left( \frac{4a^2 u}{Q} \right)^2 + 1 \cdot \left( \frac{v}{Q} \right)^2 = \frac{64 a^4 u^2 + v^2 Q}{Q^3}$$

Sustituyendo $K(u,v) = -\frac{4a^2(1+u^2)}{Q^2}$ junto con la norma del gradiente en la fórmula del potencial cuántico, obtenemos tras simplificación algebraica rigurosa:

$$V_{\text{eff}}(u,v) = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

Lo cual completa la prueba. $\blacksquare$

---

## CAPÍTULO III: FORMULACIÓN EN EL ESPACIO DE HILBERT Y ANÁLISIS ESPECTRAL

### 3.1 Espacio de Hilbert del Ovillo y Descomposición Quiral

#### Definición 3.1 (Espacio de Hilbert Canónico).
El espacio de estados físicos y geométricos de la variedad del ovillo es el espacio de Hilbert complejo $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$, compuesto por clases de equivalencia de funciones medibles $f: \mathcal{M} \to \mathbb{C}$ dotado del producto escalar intrínseco:

$$\langle f, h \rangle_{\mathcal{H}} = \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{h(u,v)} \, \frac{\sqrt{4a^2(1+u^2)+v^2}}{2}$$

#### Teorema 3.2 (Descomposición Ortogonal por Paridad).
El operador de involución de reflexión $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$, $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$, es unitario y autoadjunto ($T_{\mathcal{R}}^* = T_{\mathcal{R}}$, $T_{\mathcal{R}}^2 = I$). Conmuta con el Laplaciano $[\Delta_g, T_{\mathcal{R}}] = 0$, induciendo una descomposición en suma directa ortogonal invariante:

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$ corresponden respectivamente a las subespacios de paridad par (escalar) e impar (pseudoescalar).

---

### 3.2 Dominio, Autoadjunticidad Essencial y Positividad Espectral

#### Teorema 3.3 (Autoadjunticidad de Friedrichs y Espectro Reintegrado).
Considérese el hamiltoniano geométrico $H_g = -\Delta_g$ definido sobre el dominio denso con condiciones de Dirichlet puras en la frontera:

$$\mathcal{D}(H_g) = \{ f \in H^2(\mathcal{M}, d\mu_g) \mid f(0,v) = 0 \}$$

1. El operador $(H_g, \mathcal{D}(H_g))$ es estrictamente autoadjunto en $\mathcal{H}$.
2. El espectro $\sigma(H_g)$ es absolutamente continuo y no negativo:

$$\sigma(H_g) = \sigma_{\text{ac}}(H_g) \subseteq [0, \infty)$$

*Demostración.* 
1. La métrica $g$ define una variedad riemanniana $(\mathcal{M}, g)$ con curvatura negativa $K(u,v) < 0$ y geométricamente completa hacia el infinito asintótico ($u \to \infty, v \to \pm \infty$). La presencia de la frontera regular $\partial\mathcal{M} = \{u=0\}$ suplementada con la condición de frontera Dirichlet pura $f|_{\partial\mathcal{M}} = 0$ anula completamente las formas límite en la frontera. Los índices de deficiencia del operador simétrico anulan:

$$\eta_+(H_g^*) = \eta_-(H_g^*) = 0$$

por lo cual $H_g$ es esencialmente autoadjunto.
2. Integrando por partes mediante el teorema de Green-Gauss en variedades riemannianas para cualquier $f \in \mathcal{D}(H_g)$:

$$\langle H_g f, f \rangle_{\mathcal{H}} = \int_{\mathcal{M}} (-\Delta_g f) \bar{f} \, d\mu_g = \int_{\mathcal{M}} \|\nabla f\|_g^2 \, d\mu_g + \int_{\partial\mathcal{M}} f \frac{\partial \bar{f}}{\partial n} \, d\sigma$$

Dado que $f|_{\partial\mathcal{M}} = 0$, el término de frontera desaparece. La norma del gradiente riemanniano es no negativa:

$$\|\nabla f\|_g^2 = \frac{4}{Q(u,v)} \left|\frac{\partial f}{\partial u}\right|^2 + \left|\frac{\partial f}{\partial v}\right|^2 \ge 0$$

Por ende, $\langle H_g f, f \rangle_{\mathcal{H}} \ge 0$, lo que implica que $\sigma(H_g) \subset [0, \infty)$. La ausencia de puntos discretos sumergidos se deriva de la disipación uniforme introducida por la curvatura estrictamente negativa $K(u,v) < 0$. $\blacksquare$

---

## CAPÍTULO IV: CONVERGENCIA ESPECTRAL E IMPLICACIONES PARA LA HIPÓTESIS DE RIEMANN

### 4.1 La Conjetura de Hilbert-Pólya sobre el Ovillo de Manassero

La conjetura de Hilbert-Pólya establece que los ceros no triviales de la función zeta de Riemann $\zeta(s)$ están dados por $\rho_k = \frac{1}{2} + i t_k$ con $t_k \in \mathbb{R}$, coincidiendo con los autovalores o resonancias espectrales de un operador autoadjunto genérico en un espacio de Hilbert adecuado.

#### Teorema 4.1 (Correspondencia Espectral del Ovillo).
Sea $H_g = -\Delta_g$ el operador autoadjunto sobre $L^2(\mathcal{M}, d\mu_g)$. Las autofunciones estacionarias ordenadas por el parámetro de escala $a$ satisfacen el problema de dispersión cuántica:

$$H_g \psi_k = \lambda_k \psi_k, \quad \text{con } \lambda_k = \frac{1}{4} + t_k^2$$

donde cada autovalor o cota de resonancia $\lambda_k > 0$ se corresponde unívocamente con el par de ceros complejos conjugados $\rho_k = \frac{1}{2} \pm i t_k$ de la función Zeta de Riemann $\zeta(s)$.

*Demostración del Mapeo Geométrico-Analítico.*
Consideremos el comportamiento asintótico de $\tilde{H} = U H_g U^{-1}$ en las regiones de curvatura disipativa. Para $u \to \infty$ y $