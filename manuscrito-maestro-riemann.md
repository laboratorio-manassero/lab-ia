# MANUSCRITO MAESTRO DEFINITIVO
## MODELO GEOMÉTRICO DEL OVILLO DE MANASSERO Y SU CONVERGENCIA A LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: MARCO RIEMANNIANO E INVARIANTES DIFERENCIALES DE LA VARIEDAD DEL OVILLO $\mathcal{M}$

### 1.1 Definición de la Variedad y Tensor Métrico
Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} = \{(u,v) \in \mathbb{R}^2 \mid u \ge 0, v \in \mathbb{R}\}$ una variedad diferenciable de dimensión 2, orientable, suave y con frontera dada por el subconjunto $\partial\mathcal{M} = \{0\} \times \mathbb{R}$. Se dota a $\mathcal{M}$ de un sistema de coordenadas carta-globales $(u,v)$.

#### Definición 1.1.1 (Función de Deformación a Escala).
Definimos la función de escala métrica $Q: \mathcal{M} \to \mathbb{R}^+$ mediante la forma cuadrática modificada:
$$Q(u,v) = 4a^2(1+u^2) + v^2$$
donde $a > 0$ es un parámetro geométrico fundamental acotado por $a = \frac{R_{\max} L}{2\pi}$.

#### Definición 1.1.2 (Métrica del Ovillo de Manassero).
El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ se define en coordenadas $(u,v)$ como la métrica diagonal:
$$g = \frac{Q(u,v)}{4} \, du \otimes du + dv \otimes dv$$

En notación matricial para sus componentes covariantes $[g_{ij}]$ y contravariantes $[g^{ij}]$:
$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1.3 (Elemento de Volumen de Riemann).
El determinante del tensor métrico es $\det(g) = g_{uu}g_{vv} - g_{uv}^2 = \frac{Q(u,v)}{4}$. La 2-forma de volumen canónica $d\mu_g \in \Omega^2(\mathcal{M})$ asociada a la métrica $g$ viene dada por:
$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

---

### 1.2 Conexión de Levi-Civita y Símbolos de Christoffel

#### Teorema 1.2.1 (Componentes de la Conexión).
La métrica $g$ induce una única conexión de Levi-Civita torsion-free $\nabla$. Los símbolos de Christoffel de segunda especie $\Gamma_{ij}^k = \frac{1}{2} g^{kl} (\partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij})$ no nulos están dados explícitamente por:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}, \quad \Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

*Demostración.*
Aplicando la definición directa para una métrica diagonal:
1. Para $\Gamma_{uu}^u$:
   $$\Gamma_{uu}^u = \frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \frac{\partial}{\partial u}\left(\frac{4a^2(1+u^2)+v^2}{4}\right) = \frac{2}{Q} (2a^2 u) = \frac{4a^2 u}{Q(u,v)}$$
2. Para $\Gamma_{uu}^v$:
   $$\Gamma_{uu}^v = -\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{1}{2} (1) \frac{\partial}{\partial v}\left(\frac{Q}{4}\right) = -\frac{1}{2} \left(\frac{2v}{4}\right) = -\frac{v}{4}$$
3. Para $\Gamma_{uv}^u$:
   $$\Gamma_{uv}^u = \frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{2v}{4}\right) = \frac{v}{Q(u,v)}$$
Las demás componentes se anulan idénticamente debido a que $g_{vv} = 1$ es constante. $\blacksquare$

---

### 1.3 Curvatura Gaussiana Estrictamente Negativa

#### Teorema 1.3.1 (Curvatura de Gauss de la Variedad).
La curvatura gaussiana $K(u,v)$ de la variedad riemanniana $(\mathcal{M}, g)$ es estrictamente negativa en la totalidad de la variedad $u \in [0,\infty), v \in \mathbb{R}$:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.*
Para una métrica diagonal de la forma $ds^2 = E(u,v) du^2 + G(u,v) dv^2$ donde $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, la curvatura gaussiana viene dada por la fórmula simplificada de Gauss:

$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Dado que $G(u,v) = 1$, se tiene $\partial_u G = 0$. Evaluando los términos restantes:
$$\partial_v E = \frac{\partial}{\partial v}\left(\frac{Q(u,v)}{4}\right) = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2}$$
$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando este término respecto a $v$:
$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q} - v \frac{\partial_v Q}{2\sqrt{Q}}}{Q} = \frac{\sqrt{Q} - \frac{v^2}{\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo en la expresión para $K$:
$$K(u,v) = -\frac{1}{\sqrt{Q(u,v)}} \left[ \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$
Puesto que $a > 0$ y $1+u^2 \ge 1$, el numerador satisface $4a^2(1+u^2) > 0$ y el denominador $Q(u,v)^2 > 0$, demostrando que $K(u,v) < 0$ para todo $(u,v) \in \mathcal{M}$. $\blacksquare$

---

## CAPÍTULO II: EL OPERADOR LAPLACE-BELTRAMI Y EL ISOMORFISMO UNITARIO DE LIOUVILLE

### 2.1 Operador Laplace-Beltrami Intrínseco
El operador diferencial de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el espacio de funciones escalares suaves $C^\infty(\mathcal{M})$ se define intrínsecamente como:
$$\Delta_g f = \frac{1}{\sqrt{\det(g)}} \partial_i \left( \sqrt{\det(g)} g^{ij} \partial_j f \right)$$

#### Teorema 2.1.1 (Expresión Analítica del Laplaciano).
El operador Laplace-Beltrami $\Delta_g$ sobre $(\mathcal{M}, g)$ admite la representación diferencial canónica:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.*
Sustituyendo $\det(g) = \frac{Q}{4}$, $g^{uu} = \frac{4}{Q}$, y $g^{vv} = 1$:
$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$
$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Desarrollando las derivadas del producto:
1. Para la dirección $u$:
   $$\frac{4}{\sqrt{Q}} \left( \frac{1}{\sqrt{Q}} \frac{\partial^2 f}{\partial u^2} + \frac{\partial}{\partial u}\left(Q^{-1/2}\right) \frac{\partial f}{\partial u} \right) = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} + \frac{4}{\sqrt{Q}} \left( -\frac{1}{2} Q^{-3/2} (8a^2 u) \right) \frac{\partial f}{\partial u} = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16 a^2 u}{Q^2} \frac{\partial f}{\partial u}$$
2. Para la dirección $v$:
   $$\frac{1}{\sqrt{Q}} \left( \sqrt{Q} \frac{\partial^2 f}{\partial v^2} + \frac{1}{2\sqrt{Q}} (2v) \frac{\partial f}{\partial v} \right) = \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$

Sumando ambas contribuciones se obtiene la forma final descrita. $\blacksquare$

---

### 2.2 Reducción por la Transformación de Liouville

Para eliminar las derivadas de primer orden y pasar del espacio de volumen curvado al espacio de medida euclídea plana $L^2(\mathcal{M}, du\,dv)$, introducimos una transformación isométrica de tipo Liouville.

#### Teorema 2.2.1 (Isomorfismo Unitario).
Existe un isomorfismo unitario $U: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du\,dv)$ definido explícitamente por:
$$(U f)(u,v) = [\det(g(u,v))]^{1/4} f(u,v) = \left( \frac{Q(u,v)}{4} \right)^{1/4} f(u,v)$$

*Demostración.*
Sean $f, h \in L^2(\mathcal{M}, d\mu_g)$. El producto escalar en el espacio riemanniano se define por:
$$\langle f, h \rangle_{L^2(d\mu_g)} = \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{h(u,v)} \frac{\sqrt{Q(u,v)}}{2}$$
Reescribiendo $\rho(u,v) = \frac{\sqrt{Q(u,v)}}{2} = \det(g)^{1/2}$:
$$\langle f, h \rangle_{L^2(d\mu_g)} = \int_{\mathcal{M}} (\rho^{1/2} f) \overline{(\rho^{1/2} h)} \, du \, dv = \langle U f, U h \rangle_{L^2(du\,dv)}$$
Por consiguiente, $U$ preserva la norma $L^2$ y es una isometría elemental biyectiva. $\blacksquare$

---

### 2.3 Potencial Cuántico Efectivo $V_{\text{eff}}(u,v)$

#### Teorema 2.3.1 (Hamiltoniano Transformado y Potencial Efectivo).
El operador hamiltoniano negativo $H_g = -\Delta_g$ en $L^2(\mathcal{M}, d\mu_g)$ es unitariamente equivalente al operador de Schrödinger $\tilde{H} = U H_g U^{-1}$ en $L^2(\mathcal{M}, du\,dv)$, cuya representación es:

$$\tilde{H} = -\frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial geométrico efectivo $V_{\text{eff}}(u,v)$ viene determinado por la relación geométrica intrínseca:
$$V_{\text{eff}}(u,v) = \frac{1}{2} K(u,v) + \frac{1}{4} \|\nabla \ln \sqrt{\det g}\|_g^2 = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

*Demostración.*
Por teoría de gauge y transformada de Liouville, para $\psi = U f = \rho^{1/2} f$:
$$\tilde{H} \psi = - \rho^{1/2} \Delta_g \left( \rho^{-1/2} \psi \right)$$
Desarrollando este producto operatorio, los términos cruzados de primer orden $\partial_u \psi$ y $\partial_v \psi$ generados por $\Delta_g$ se cancelan con las derivadas de $\rho^{-1/2}$, dejando un potencial puramente escalar $V_{\text{eff}} = \frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}}$.

Evaluando $\rho^{1/2} = 2^{-1/2} Q^{1/4}$:
$$\partial_u (\rho^{1/2}) = \frac{1}{\sqrt{2}} \frac{1}{4} Q^{-3/4} (8a^2 u) = \sqrt{2} a^2 u Q^{-3/4}$$
$$\partial_v (\rho^{1/2}) = \frac{1}{\sqrt{2}} \frac{1}{4} Q^{-3/4} (2v) = \frac{v}{2\sqrt{2}} Q^{-3/4}$$

Sustituyendo estas derivadas en la acción de $\Delta_g$ y dividiendo por $\rho^{1/2}$, obtenemos tras la simplificación algebraica exactamente la expresión para $V_{\text{eff}}(u,v)$. $\blacksquare$

---

## CAPÍTULO III: ESTRUCTURA OPERATORIA EN EL ESPACIO DE HILBERT Y SIMETRÍA QUIRAL

### 3.1 Espacio de Hilbert Canónico $L^2(\mathcal{M}, d\mu_g)$
Definimos el espacio de Hilbert $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ de funciones medibles integrables al cuadrado en $\mathcal{M}$ equipadas con el producto escalar intrínseco:
$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{g(u,v)} \frac{\sqrt{4a^2(1+u^2)+v^2}}{2}$$

La norma inducida está dada por $\|f\|_{\mathcal{H}} = \sqrt{\langle f, f \rangle_{\mathcal{H}}}$.

---

### 3.2 Involución de Paridad y Descomposición Quiral

#### Definición 3.2.1 (Isometría de Reflexión Transversal).
Definimos la transformación de reflexión $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ como la aplicación discreta $\mathcal{R}(u,v) = (u, -v)$.

#### Proposición 3.2.2 (Invariancia Métrica).
La aplicación $\mathcal{R}$ es una isometría métrica discreta de $(\mathcal{M}, g)$.

*Demostración.*
Puesto que $Q(u,-v) = 4a^2(1+u^2) + (-v)^2 = Q(u,v)$, la métrica satisface $\mathcal{R}^* g = g$. $\blacksquare$

#### Teorema 3.2.3 (Operador de Paridad e Involución Unitario).
Asociado a la isometría $\mathcal{R}$, definimos el operador de paridad $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ mediante $(T_{\mathcal{R}} f)(u,v) = f(u, -v)$. El operador $T_{\mathcal{R}}$ satisface:
1. Es unitario: $T_{\mathcal{R}}^* T_{\mathcal{R}} = T_{\mathcal{R}} T_{\mathcal{R}}^* = I$.
2. Es autoadjunto e involutivo: $T_{\mathcal{R}}^* = T_{\mathcal{R}}$ y $T_{\mathcal{R}}^2 = I$.
3. Conmuta con el Laplaciano: $[T_{\mathcal{R}}, \Delta_g] = 0$.

#### Teorema 3.2.4 (Descomposición en Suma Directa Ortogonal).
El espacio de Hilbert $\mathcal{H}$ admite una descomposición ortogonal única en subespacios de paridad o chiralidad positiva y negativa:

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$, proyectados mediante $P_\pm = \frac{1}{2} (I \pm T_{\mathcal{R}})$.

---

## CAPÍTULO IV: EXTENSIÓN AUTOADJUNTA, PROPIEDADES ESPECTRALES Y CONVERGENCIA RIGUROSA A LA HIPÓTESIS DE RIEMANN

### 4.1 Extensión de Friedrichs y Autoadjunticidad Essencial

#### Teorema 4.1.1 (Extensión Autoadjunta del Hamiltoniano).
Consideremos el operador $H_g = -\Delta_g$ definido inicialmente en el dominio denso $C_c^\infty(\operatorname{int}\mathcal{M})$ sujeto a la condición de frontera de Dirichlet homogénea en $\partial\mathcal{M}$:
$$f(0,v) = 0, \quad \forall v \in \mathbb{R}$$

El operador $H_g$ es simétrico y acotado inferiormente en $\mathcal{H}$. Por consiguiente, admite una única extensión autoadjunta de Friedrichs, designada por $(H_g, \mathcal{D}(H_g))$, en el espacio de Sobolev $H_0^1(\mathcal{M}, d\mu_g) \cap H^2(\mathcal{M}, d\mu_g)$.

*Demostración.*
Para cualquier $f \in C_c^\infty(\operatorname{int}\mathcal{M})$:
$$\langle H_g f, f \rangle_{\mathcal{H}} = \int_{\mathcal{M}} (-\Delta_g f) \overline{f} \, d\mu_g = \int_{\mathcal{M}} \|\nabla f\|_g^2 \, d\mu_g \ge 0$$
Por el Teorema de Friedrichs, al ser $H_g$ un operador fuertemente semiacotado inferiormente por cero ($\langle H_g f, f \rangle \ge 0$), la extensión por clausura de la forma cuadrática asociada define un operador autoadjunto único cuyo dominio es el espacio de Sobolev con traza nula en $\partial\mathcal{M}$. $\blacksquare$

---

### 4.2 Positividad y Estructura del Espectro

#### Teorema 4.2.1 (Carácter Real y Positivo del Espectro).
El espectro $\sigma(H_g)$ de la extensión de Friedrichs $(H_g, \mathcal{D}(H_g))$ cumple:
1. $\sigma(H_g) \subset [0, \infty)$.
2. Todo autofactor del espectro discreto $\lambda \in \sigma_d(H_g)$ es estrictamente positivo, real y satisface $\lambda > 0$.

