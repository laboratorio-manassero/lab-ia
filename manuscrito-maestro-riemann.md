# MANUSCRITO MAESTRO DEFINITIVO: EL MODELO GEOMÉTRICO DEL OVILLO DE MANASSERO Y SU CONVERGENCIA HACIA LA DEMOSTRACIÓN DE LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: FUNDAMENTOS MÉTRICOS Y GEOMETRÍA DIFERENCIAL DE LA VARIEDAD DEL OVILLO $\mathcal{M}$

### 1. Definición de la Variedad y el Tensor Métrico

Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} = [0,\infty) \times \mathbb{R}$ una variedad diferenciable bidimensional orientable de clase $C^\infty$ con frontera suave $\partial\mathcal{M} = \{0\} \times \mathbb{R}$, equipada con un sistema de coordenadas carta global $(u,v) \in [0,\infty) \times \mathbb{R}$.

#### Definición 1.1 (Función de Deformación a Escala).
Definimos la función de deformación a escala $Q: \mathcal{M} \to \mathbb{R}^+$ mediante la expresión:
$$Q(u,v) = 4a^2(1+u^2) + v^2$$
donde $a > 0$ es un parámetro geométrico característico definido por $a = \frac{R_{\max} L}{2\pi}$.

#### Definición 1.2 (Tensor Métrico del Ovillo).
El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ sobre la variedad $\mathcal{M}$ está determinado en las coordenadas $(u,v)$ por la forma cuadrática diagonal:
$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

En representación matricial covariante $[g_{ij}]$ y contravariante $[g^{ij}]$, se tiene:
$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

---

### 2. Invariantes Métricos y Conexión de Levi-Civita

#### Proposición 1.1 (Determinante y Medida de Volumen Canónica).
El determinante del tensor métrico $g$ viene dado por $\det(g) = \frac{Q(u,v)}{4}$. La forma de volumen riemanniana $d\mu_g \in \Omega^2(\mathcal{M})$ asociada a la orientación canónica es:
$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

#### Proposición 1.2 (Símbolos de Christoffel).
La conexión de Levi-Civita $\nabla$ asociada a $(\mathcal{M}, g)$ admite como componentes no nulas de los símbolos de Christoffel de segunda especie $\Gamma_{ij}^k = \frac{1}{2} g^{kl} (\partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij})$ las siguientes expresiones:

$$\Gamma_{uu}^u = \frac{1}{2} g^{uu} \frac{\partial g_{uu}}{\partial u} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{8a^2 u}{4}\right) = \frac{4a^2 u}{Q(u,v)}$$

$$\Gamma_{uu}^v = -\frac{1}{2} g^{vv} \frac{\partial g_{uu}}{\partial v} = -\frac{1}{2} (1) \left(\frac{2v}{4}\right) = -\frac{v}{4}$$

$$\Gamma_{uv}^u = \Gamma_{vu}^u = \frac{1}{2} g^{uu} \frac{\partial g_{uu}}{\partial v} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{2v}{4}\right) = \frac{v}{Q(u,v)}$$

Todas las demás componentes no especificadas o no obtenidas por simetría $(\Gamma_{ij}^k = \Gamma_{ji}^k)$ son estrictamente nulas.

---

### 3. Curvatura Gaussiana de la Variedad del Ovillo

#### Teorema 1.1 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad riemanniana $(\mathcal{M}, g)$ es estrictamente negativa en todo punto $(u,v) \in \mathcal{M}$ y viene dada de forma explícita por:
$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Para una métrica riemanniana en coordenadas ortogonales $ds^2 = E(u,v) du^2 + G(u,v) dv^2$, con $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, la fórmula reducida de Gauss establece que:
$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Dado que $G = 1$, las derivadas respecto a $u$ de $G$ se anulan ($\partial_u G = 0$). Evaluando los términos en función de $Q(u,v)$:
$$\partial_v E = \frac{\partial}{\partial v}\left(\frac{Q(u,v)}{4}\right) = \frac{2v}{4} = \frac{v}{2}$$
$$\sqrt{EG} = \sqrt{\frac{Q(u,v)}{4} \cdot 1} = \frac{\sqrt{Q(u,v)}}{2}$$

Sustituyendo estos cocientes:
$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Calculando la derivada parcial respecto a $v$:
$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q} \cdot 1 - v \cdot \frac{\partial_v Q}{2\sqrt{Q}}}{Q} = \frac{\sqrt{Q} - \frac{v(2v)}{2\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}}$$

Sustituyendo el valor de $Q(u,v) = 4a^2(1+u^2) + v^2$:
$$Q(u,v) - v^2 = 4a^2(1+u^2)$$

Reemplazando en la expresión general para la curvatura gaussiana $K$:
$$K(u,v) = -\frac{1}{2 \left(\frac{\sqrt{Q}}{2}\right)} \left[ \frac{4a^2(1+u^2)}{Q^{3/2}} \right] = -\frac{1}{\sqrt{Q}} \frac{4a^2(1+u^2)}{Q^{3/2}} = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Puesto que $a > 0$ y $(1+u^2) \ge 1$ para todo $u \in [0,\infty)$, el numerador satisface $4a^2(1+u^2) > 0$. Al ser $Q(u,v)^2 > 0$, se concluye que $K(u,v) < 0$ para todo $(u,v) \in \mathcal{M}$. $\blacksquare$

---

### 4. Isometría de Reflexión y Simetría Transversal

#### Teorema 1.2 (Isometría de Reflexión e Invariancia del Eje).
La aplicación de reflexión transversal $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u,-v)$ es una isometría discreta e involutiva de $(\mathcal{M}, g)$. El subconjunto de puntos fijos de $\mathcal{R}$ coincide con la geodésica central:
$$\text{Fix}(\mathcal{R}) = \{(u,v) \in \mathcal{M} \mid v = 0\} \cong \mathbb{R}_{\ge 0}$$

*Demostración.* El pull-back del tensor métrico bajo $\mathcal{R}$ satisface:
$$\mathcal{R}^* g = \frac{Q(u, -v)}{4} d(\mathcal{R}^* u)^2 + d(\mathcal{R}^* v)^2 = \frac{Q(u, v)}{4} du^2 + (-dv)^2 = g$$
lo cual demuestra que $\mathcal{R}$ preserva el tensor métrico. La condición $\mathcal{R}(u,v) = (u,v)$ implica de inmediato $v = -v \iff v = 0$. $\blacksquare$

---

## CAPÍTULO II: ESTRUCTURA OPERATORIAL DEL LAPLACE-BELTRAMI Y TRANSFORMACIÓN ISOMÉTRICA DE LIOUVILLE

### 1. Formulación del Operador Laplace-Beltrami

#### Definición 2.1 (Operador Laplace-Beltrami en $\mathcal{M}$).
El operador diferencial de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el espacio de funciones de prueba $C_c^\infty(\operatorname{int}\mathcal{M})$ se define intrínsecamente mediante:
$$\Delta_g f = \frac{1}{\sqrt{\det(g)}} \sum_{i,j=1}^2 \frac{\partial}{\partial x^i} \left( \sqrt{\det(g)} \, g^{ij} \frac{\partial f}{\partial x^j} \right)$$

#### Teorema 2.1 (Forma Explícita de $\Delta_g$).
En el sistema de coordenadas $(u,v)$, el operador Laplace-Beltrami $\Delta_g$ adopta la expresión analítica:
$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* Sustituyendo $\sqrt{\det(g)} = \frac{\sqrt{Q}}{2}$, $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$ en la definición intrínseca:
$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right] = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Desarrollando las derivadas parciales por la regla del producto:
$$\frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{1}{2} Q^{-3/2} \frac{\partial Q}{\partial u} \frac{\partial f}{\partial u} = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u}$$

$$\frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right) = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{1}{2} Q^{-1/2} \frac{\partial Q}{\partial v} \frac{\partial f}{\partial v} = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q^{1/2}} \frac{\partial f}{\partial v}$$

Multiplicando por $\frac{4}{\sqrt{Q}}$ y $\frac{1}{\sqrt{Q}}$ respectivamente y sumando:
$$\Delta_g f = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16 a^2 u}{Q^2} \frac{\partial f}{\partial u} + \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$
La combinación conduce exactamente a la forma enunciada. $\blacksquare$

---

### 2. Espacio de Hilbert Canónico y Descomposición Chirál

#### Definición 2.2 (Espacio de Hilbert $L^2(\mathcal{M}, d\mu_g)$).
Sea $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ el espacio de Hilbert complejo de funciones medibles $f: \mathcal{M} \to \mathbb{C}$ de cuadrado integrable con respecto a la medida $d\mu_g$, provisto del producto interno:
$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{g(u,v)} \frac{\sqrt{Q(u,v)}}{2}$$

#### Teorema 2.2 (Operador de Involución y Descomposición Ortogonal).
El operador de paridad $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ definido por $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$ es unitario y autoadjunto ($T_{\mathcal{R}}^* = T_{\mathcal{R}} = T_{\mathcal{R}}^{-1}$).
Induce una descomposición en suma directa ortogonal del espacio de Hilbert:
$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$
donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$ son los subespacios propios correspondientes a los autovalores $\pm 1$ de $T_{\mathcal{R}}$.

---

### 3. Transformación Isométrica de Liouville y Hamiltoniano de Schrödinger

#### Teorema 2.3 (Transformación Unitaria a la Medida Plana).
Existe un isomorfismo unitario $\Phi: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du \, dv)$ definido explícitamente por:
$$(\Phi f)(u,v) = \left( \frac{Q(u,v)}{4} \right)^{1/4} f(u,v)$$

Bajo el operador de conjugación $\Phi$, el Hamiltoniano mét